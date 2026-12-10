const test = require('node:test')
const assert = require('node:assert/strict')
const { agentIndicator, stepText, stepDetail } = require('../desktop/services/browser-agent-trace.cjs')
const { BrowserSessionService } = require('../desktop/services/browser-session.cjs')

test('step text names the target and masks sensitive input', () => {
  assert.equal(stepText('click', '提交'), '点击「提交」')
  assert.equal(stepText('read', ''), '读取页面')
  assert.equal(stepDetail({ action:'fill', value:'hello  world' }, false), 'hello world')
  assert.equal(stepDetail({ action:'fill', value:'hunter2' }, true), '••••••')
  assert.equal(stepDetail({ action:'open', url:'https://example.com/a' }, false), 'https://example.com/a')
  assert.equal(stepDetail({ action:'scroll', value:-200 }, false), '向上')
})

function fakeService() {
  const listeners = {}
  const profile = { setPermissionRequestHandler() {}, setPermissionCheckHandler() {}, on() {}, removeListener() {}, webRequest:{ onBeforeRequest() {} } }
  const settings = new Map()
  const store = { getSetting:key => settings.get(key), setSetting:(key, value) => settings.set(key, value) }
  const evaluated = []
  class WebContentsView {
    constructor() {
      const wc = {
        id:1, on:(name, fn) => { listeners[name] = fn }, once() {}, setWindowOpenHandler() {}, getURL:() => 'https://example.com/', getTitle:() => 'Example',
        isLoading:() => false, isDestroyed:() => false, setBackgroundThrottling() {}, close() {}, stop() {},
        navigationHistory:{ canGoBack:() => false, canGoForward:() => false },
        executeJavaScriptInIsolatedWorld:async (_world, [{ code }]) => {
          evaluated.push(code)
          if (code.includes('"indicate"')) return { ok:true, value:{ label:'提交订单', sensitive:false } }
          if (code.includes('"click"') && code.includes('broken')) return { ok:false, error:'元素已失效，请重新读取页面。' }
          return { ok:true, value:{ text:'' } }
        },
      }
      this.webContents = wc
    }
    setBounds() {} getBounds() { return { x:0, y:0, width:800, height:600 } } setVisible() {}
  }
  const win = { isVisible:() => true, contentView:{ addChildView() {}, removeChildView() {} }, isDestroyed:() => false }
  const electron = { session:{ fromPartition:() => profile }, WebContentsView, BrowserWindow:class {} }
  const service = new BrowserSessionService({ electron, store, getWindow:() => win })
  return { service, evaluated, settings }
}

test('model actions are recorded as readable steps with success and failure', async () => {
  const { service, evaluated } = fakeService()
  const tab = await service.create('c1')
  service.shown = tab
  service.permit('c1', 'https://example.com/')
  const ref = `${tab.id}.${tab.epoch}.main:ok`
  await service.execute('c1', { action:'click', tabId:tab.id, ref })
  assert.ok(evaluated.some(code => code.includes('"indicate"') && code.includes('\\"draw\\":true')), 'draws the cursor when the tab is visible')
  await assert.rejects(service.execute('c1', { action:'click', tabId:tab.id, ref:`${tab.id}.${tab.epoch}.main:broken` }))
  const steps = service.snapshot('c1').tabs[0].steps
  assert.equal(steps.length, 2)
  assert.deepEqual(steps.map(step => [step.text, step.status]), [['点击「提交订单」', 'done'], ['点击「提交订单」', 'failed']])
  assert.match(steps[1].error, /元素已失效/)
})

test('cursor overlay stays outside page reads and never takes input', async t => {
  let chromium
  try { ({ chromium } = require('playwright')) } catch { t.skip('playwright not installed'); return }
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    await page.setContent('<main><button aria-label="提交订单">提交</button><input type="password" name="password"></main>')
    const result = await page.evaluate(source => {
      const fn = eval('(' + source + ')')
      globalThis.__stableElements = new Map([['b', document.querySelector('button')], ['p', document.querySelector('input')]])
      const before = document.body.innerText
      const button = fn('indicate', 'b', JSON.stringify({ draw:true, kind:'click', text:'点击' }))
      const password = fn('indicate', 'p', JSON.stringify({ draw:false, kind:'fill' }))
      const host = document.querySelector('stable-agent-cursor')
      const state = { button, password, hostInBody:document.body.contains(host), sameText:document.body.innerText === before, pointer:getComputedStyle(host).pointerEvents, scanned:document.querySelectorAll('body *').length }
      fn('clear', '', '')
      return { ...state, cleared:!document.querySelector('stable-agent-cursor') }
    }, agentIndicator.toString())
    assert.deepEqual(result.button, { label:'提交订单', sensitive:false })
    assert.equal(result.password.sensitive, true)
    assert.equal(result.hostInBody, false)
    assert.equal(result.sameText, true)
    assert.equal(result.pointer, 'none')
    assert.equal(result.scanned, 3)
    assert.equal(result.cleared, true)
  } finally { await browser.close() }
})
