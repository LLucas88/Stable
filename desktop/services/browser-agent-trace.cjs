'use strict'
// Makes the model's browser actions visible: an animated cursor and target
// highlight drawn inside the page, and a per-tab step log shown in the panel.

const STEP_LABELS = { open:'打开网页', read:'读取页面', audit:'检查布局', resize:'调整视口', click:'点击', fill:'输入', select:'选择', close:'关闭标签页', scroll:'滚动', locate:'查找元素', wait:'等待', key:'按键', hover:'悬停', drag:'拖拽', screenshot:'截图', frames:'读取框架', history:'读取历史', diagnostics:'读取诊断' }
// Actions that point at something on the page and get a cursor.
const POINTER_ACTIONS = new Set(['click', 'fill', 'select', 'hover', 'drag', 'key', 'scroll'])
const MAX_STEPS = 40

// Runs in the same isolated world as the page actions so it can resolve refs.
// Drawn in a closed shadow root attached to <html>, outside <body>, so page
// reads (which scan `body *`) never see it, and with pointer-events:none so it
// never intercepts input.
function agentIndicator(action, ref, value) {
  const options = value ? JSON.parse(value) : {}
  const state = globalThis.__stableAgentCursor
  if (action === 'clear') { state?.host.remove(); globalThis.__stableAgentCursor = null; return { cleared:true } }
  const element = ref ? globalThis.__stableElements?.get(ref) : null
  let target = element
  if (!target && options.kind === 'key') { target = document.activeElement; while (target?.shadowRoot?.activeElement) target = target.shadowRoot.activeElement; if (target === document.body) target = null }
  const sensitive = Boolean(target && /password|file|hidden|token|secret|one-time-code|验证码|密码/i.test([target.type, target.name, target.id, target.autocomplete].join(' ')))
  const describe = el => {
    if (!el) return ''
    const text = el.getAttribute?.('aria-label') || el.labels?.[0]?.innerText || el.getAttribute?.('placeholder') || el.getAttribute?.('title') || el.getAttribute?.('alt') || (sensitive ? '' : el.innerText) || el.name || el.tagName?.toLowerCase() || ''
    return String(text).replace(/\s+/g, ' ').trim().slice(0, 40)
  }
  const label = describe(target)
  if (!options.draw) return { label, sensitive }
  if (target?.isConnected && target.getClientRects().length) {
    const r = target.getBoundingClientRect()
    if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) target.scrollIntoView({ block:'center', inline:'nearest', behavior:'instant' })
  }
  let cursor = state
  if (!cursor?.host.isConnected) {
    const host = document.createElement('stable-agent-cursor')
    host.setAttribute('aria-hidden', 'true')
    host.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none;display:block;'
    const shadow = host.attachShadow({ mode:'closed' })
    shadow.innerHTML = `<style>
      :host{all:initial}*{box-sizing:border-box}
      .box{position:fixed;border:2px solid #2f6bff;border-radius:6px;background:#2f6bff14;box-shadow:0 0 0 4px #2f6bff26;opacity:0;transition:opacity .18s ease,left .32s ease,top .32s ease,width .32s ease,height .32s ease}
      .box[data-on]{opacity:1}
      .tag{position:fixed;max-width:260px;padding:3px 9px;border-radius:999px;background:#2f6bff;color:#fff;font:600 12px/18px system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0;transition:opacity .18s ease,left .32s ease,top .32s ease}
      .tag[data-on]{opacity:1}
      .cursor{position:fixed;width:22px;height:22px;margin:-2px 0 0 -3px;transition:left .38s cubic-bezier(.3,.7,.2,1),top .38s cubic-bezier(.3,.7,.2,1),opacity .3s ease;filter:drop-shadow(0 1px 2px #0006)}
      .ripple{position:fixed;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;border:2px solid #2f6bff;opacity:0}
      .ripple[data-on]{animation:ripple .55s ease-out}
      @keyframes ripple{from{transform:scale(.3);opacity:.9}to{transform:scale(1.6);opacity:0}}
      @media (prefers-reduced-motion:reduce){.box,.tag,.cursor{transition:none}.ripple[data-on]{animation:none}}
    </style><div class="box"></div><div class="tag"></div><div class="ripple"></div>
    <svg class="cursor" viewBox="0 0 24 24"><path d="M4 2.5 19.5 12l-6.6 1.6 3.6 7-2.7 1.4-3.6-7L5.5 19.5z" fill="#2f6bff" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`
    document.documentElement.append(host)
    const parts = { box:shadow.querySelector('.box'), tag:shadow.querySelector('.tag'), ripple:shadow.querySelector('.ripple'), cursor:shadow.querySelector('.cursor') }
    cursor = { host, ...parts, x:innerWidth / 2, y:innerHeight / 2, timers:[] }
    Object.assign(cursor.cursor.style, { left:cursor.x + 'px', top:cursor.y + 'px' })
    globalThis.__stableAgentCursor = cursor
  }
  for (const timer of cursor.timers) clearTimeout(timer)
  cursor.timers = []
  const rect = target?.isConnected ? target.getBoundingClientRect() : null
  const x = rect ? rect.x + Math.min(rect.width / 2, 48) : innerWidth / 2
  const y = rect ? rect.y + rect.height / 2 : innerHeight / 2
  cursor.x = x; cursor.y = y
  cursor.cursor.style.opacity = '1'
  Object.assign(cursor.cursor.style, { left:x + 'px', top:y + 'px' })
  if (rect) {
    Object.assign(cursor.box.style, { left:rect.x - 4 + 'px', top:rect.y - 4 + 'px', width:rect.width + 8 + 'px', height:rect.height + 8 + 'px' })
    cursor.box.toggleAttribute('data-on', true)
  } else cursor.box.removeAttribute('data-on')
  cursor.tag.textContent = options.text ? options.text + (label ? `「${label}」` : '') : ''
  const tagTop = rect ? (rect.y > 30 ? rect.y - 28 : rect.bottom + 8) : y + 24
  Object.assign(cursor.tag.style, { left:Math.max(8, Math.min(innerWidth - 268, rect ? rect.x - 4 : x)) + 'px', top:Math.max(8, Math.min(innerHeight - 30, tagTop)) + 'px' })
  cursor.tag.toggleAttribute('data-on', Boolean(options.text))
  if (['click', 'select', 'drag'].includes(options.kind)) cursor.timers.push(setTimeout(() => {
    Object.assign(cursor.ripple.style, { left:x + 'px', top:y + 'px' })
    cursor.ripple.removeAttribute('data-on'); void cursor.ripple.offsetWidth; cursor.ripple.toggleAttribute('data-on', true)
  }, 380))
  cursor.timers.push(setTimeout(() => { cursor.box.removeAttribute('data-on'); cursor.tag.removeAttribute('data-on') }, 1600))
  cursor.timers.push(setTimeout(() => { cursor.cursor.style.opacity = '0' }, 5000))
  return { label, sensitive }
}

function stepText(action, label) {
  const verb = STEP_LABELS[action] || action
  return label ? `${verb}「${label}」` : verb
}

function stepDetail(args, sensitive) {
  if (args.action === 'open' && typeof args.url === 'string') return args.url.slice(0, 200)
  if (args.action === 'fill' && typeof args.value === 'string') return sensitive ? '••••••' : args.value.replace(/\s+/g, ' ').slice(0, 60)
  if (['select', 'key', 'wait', 'locate'].includes(args.action) && args.value !== undefined) return String(args.value).slice(0, 60)
  if (args.action === 'scroll') return Number(args.value) < 0 ? '向上' : '向下'
  return ''
}

function pushStep(tab, step) {
  tab.steps = [...(tab.steps || []), step].slice(-MAX_STEPS)
  return step
}

module.exports = { agentIndicator, stepText, stepDetail, pushStep, POINTER_ACTIONS, STEP_LABELS, MAX_STEPS }
