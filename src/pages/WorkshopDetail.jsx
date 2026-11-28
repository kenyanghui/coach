import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { COMPLIANCE, SITE } from '../data/site'
import workshops from '../data/workshops'
import { GUIDES, INSTRUCTOR, HANDOUTS } from '../data/workshopGuides'

const fade = (i) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: i * 0.06 },
  viewport: { once: true },
})

function CopyBtn({ text }) {
  const [ok, setOk] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setOk(true)
    setTimeout(() => setOk(false), 1600)
  }
  return (
    <button onClick={copy} className={`shrink-0 px-3 py-1 rounded-full text-[12px] font-semibold transition-colors ${ok ? 'bg-[#0f9d8f]/15 text-[#0f9d8f]' : 'bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e14e15]/10 hover:text-[#e14e15]'}`}>
      {ok ? '已复制 ✓' : '复制'}
    </button>
  )
}

function Step({ sec, color, done, onToggle }) {
  return (
    <section className="apple-card p-6 md:p-7 mb-6">
      <div className="flex items-start gap-3 mb-2">
        <span className="mt-1 w-7 h-7 rounded-lg shrink-0 inline-flex items-center justify-center text-white text-[13px] font-bold" style={{ background: color }}>{sec.n}</span>
        <div>
          <h3 className="text-[18px] font-bold text-[#1d1d1f] leading-snug">{sec.sec}</h3>
          <p className="text-[13px] text-[#6e6e73] mt-0.5">本节目标：{sec.goal} ｜ 预计 {sec.mins} 分钟</p>
        </div>
      </div>
      <ol className="mt-4 space-y-4">
        {sec.items.map((it) => {
          const key = `${sec.n}-${it.n}`
          const checked = done[key]
          return (
            <li key={key} className={`rounded-2xl border p-4 md:p-5 transition-colors ${checked ? 'border-[#0f9d8f]/40 bg-[#0f9d8f]/[.04]' : 'border-[#e8e8ed] bg-[#fafafa]'}`}>
              <div className="flex items-start gap-3">
                <input type="checkbox" checked={!!checked} onChange={() => onToggle(key)} className="mt-1 w-4 h-4 accent-[#0f9d8f] cursor-pointer" />
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] font-semibold text-[#1d1d1f] mb-1">{it.n}. {it.t}</div>
                  <p className="text-[13.5px] text-[#424245] leading-relaxed mb-2">{it.how}</p>
                  <div className="rounded-xl bg-[#e9f7f0] px-3.5 py-2 text-[13px] text-[#17845b] leading-relaxed mb-2">
                    <b>检查点（看到才算做对）：</b>{it.cp}
                  </div>
                  <div className="rounded-xl bg-[#fdf0ec] px-3.5 py-2 text-[13px] text-[#b3492a] leading-relaxed">
                    <b>卡住怎么办：</b>{it.fix}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default function WorkshopDetail() {
  const { id } = useParams()
  const w = workshops.find((x) => x.id === id)
  const g = GUIDES[id]
  const storageKey = `coach-ws-done-${id}`

  const [done, setDone] = useState({})
  useEffect(() => {
    try { setDone(JSON.parse(localStorage.getItem(storageKey) || '{}')) } catch { setDone({}) }
  }, [storageKey])

  const total = useMemo(() => g ? g.steps.reduce((a, s) => a + s.items.length, 0) : 0, [g])
  const doneCount = Object.values(done).filter(Boolean).length

  if (!w || !g) return <Navigate to="/workshops" replace />

  const toggle = (key) => {
    const next = { ...done, [key]: !done[key] }
    setDone(next)
    try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch {}
  }
  const reset = () => { setDone({}); try { localStorage.removeItem(storageKey) } catch {} }

  const pct = total ? Math.round((doneCount / total) * 100) : 0
  const color = g.color

  return (
    <div className="pt-20 pb-16">
      {/* Hero */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center gap-2 text-[13px] text-[#86868b] mb-5">
          <Link to="/workshops" className="hover:text-[#e14e15] transition-colors">← 返回量工坊</Link>
          <span>·</span>
          <span>{w.no}</span>
        </div>
        <div className="eyebrow" style={{ color }}>{g.hero.tag}</div>
        <h1 className="headline text-[34px] md:text-[46px] mt-3 mb-5 leading-[1.1]">
          {g.hero.h1a}<br />
          <span className="gradient-text">{g.hero.h1b}</span>
        </h1>
        <p className="text-[16px] text-[#6e6e73] leading-relaxed max-w-2xl mb-6">{g.hero.lead}</p>

        <div className="flex flex-wrap gap-x-8 gap-y-3 text-[14px] text-[#424245] mb-7">
          <span>📅 {g.hero.date}</span>
          <span>📍 {g.hero.place}</span>
          <span>💰 {g.hero.fee}</span>
        </div>

        <div className="flex flex-wrap gap-3 mb-4">
          <a href="#guide" className="px-5 py-2.5 rounded-full text-white text-[14px] font-semibold shadow-md hover:opacity-90 transition-opacity" style={{ background: color }}>开始自助跟做 →</a>
          <a href="#prep" className="px-5 py-2.5 rounded-full text-[14px] font-semibold bg-white border border-[#e8e8ed] text-[#1d1d1f] hover:border-[#e14e15]/40 transition-colors">课前准备清单</a>
          <a href="#prompts" className="px-5 py-2.5 rounded-full text-[14px] font-semibold bg-white border border-[#e8e8ed] text-[#1d1d1f] hover:border-[#e14e15]/40 transition-colors">提示词卡</a>
        </div>
        <p className="text-[13px] text-[#86868b] mb-14">自助版没有讲师也能做完：一步一步照做，每步都有「检查点」和「卡住怎么办」。做完的勾选会自动保存在这台设备上。</p>

        {/* pains */}
        <motion.div {...fade(0)} className="apple-card p-7 mb-6">
          <h2 className="text-[20px] font-bold text-[#1d1d1f] mb-3">你是不是也这样？</h2>
          <ul className="space-y-2">
            {g.pains.map((p) => <li key={p} className="text-[14.5px] text-[#424245] leading-relaxed">{p}</li>)}
          </ul>
        </motion.div>

        {/* takes */}
        <motion.div {...fade(0)} className="mb-6">
          <h2 className="text-[20px] font-bold text-[#1d1d1f] mb-3">做完带走三件真东西（不是听，是做出来）</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {g.takes.map((t, i) => (
              <motion.div key={t.t} {...fade(i)} className="apple-card p-6">
                <div className="text-[22px] mb-2" style={{ color }}>✓</div>
                <div className="text-[15.5px] font-bold text-[#1d1d1f] mb-1.5">{t.t}</div>
                <div className="text-[13.5px] text-[#6e6e73] leading-relaxed">{t.d}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* agenda */}
        <motion.div {...fade(0)} className="apple-card p-7 mb-6">
          <h2 className="text-[20px] font-bold text-[#1d1d1f] mb-4">3 小时怎么上</h2>
          <div className="grid md:grid-cols-3 gap-4 mb-5">
            {g.agenda.map((a) => (
              <div key={a.n} className="rounded-2xl bg-[#f5f5f7] p-5">
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-[15px] font-bold" style={{ color }}>{a.n}</span>
                  <span className="text-[12px] text-[#86868b] font-medium">{a.t}</span>
                </div>
                <div className="text-[13.5px] text-[#424245] leading-relaxed">{a.d}</div>
              </div>
            ))}
          </div>
          <p className="text-[13.5px] text-[#6e6e73] leading-relaxed">{g.method}</p>
        </motion.div>

        {/* instructor */}
        <motion.div {...fade(0)} className="apple-card p-7 mb-6">
          <div className="eyebrow mb-3">主讲的教练</div>
          <div className="flex items-start gap-4 mb-3">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-[22px] font-black shrink-0" style={{ background: color }}>杨</div>
            <div>
              <div className="text-[18px] font-bold text-[#1d1d1f]">{INSTRUCTOR.name}</div>
              <div className="text-[14px] font-semibold mt-0.5" style={{ color }}>{INSTRUCTOR.title}</div>
            </div>
          </div>
          <ul className="space-y-1 mb-4">
            {INSTRUCTOR.lines.map((l) => <li key={l} className="text-[13.5px] text-[#424245]">{l}</li>)}
          </ul>
          <p className="text-[13.5px] text-[#6e6e73] leading-relaxed">{INSTRUCTOR.note}</p>
        </motion.div>

        {/* prep */}
        <motion.div {...fade(0)} id="prep" className="apple-card p-7 mb-14 scroll-mt-20">
          <h2 className="text-[20px] font-bold text-[#1d1d1f] mb-1">开工前三件事 · 先备账号、选好票</h2>
          <p className="text-[13.5px] text-[#6e6e73] mb-4">主线用电脑（Win/Mac 通用）。本期所有 WorkBuddy 操作都是把写好的话复制给它——全程说人话，不需要懂任何技术词。</p>
          <div className="overflow-x-auto">
            <table className="w-full text-[13.5px]">
              <thead>
                <tr className="text-left text-[12.5px] text-[#86868b] font-semibold">
                  <th className="py-2 pr-4">你需要有</th>
                  <th className="py-2 pr-4">怎么确认已有</th>
                  <th className="py-2">没有怎么办</th>
                </tr>
              </thead>
              <tbody>
                {g.prep.map((p) => (
                  <tr key={p.k} className="border-t border-[#f0f0f2]">
                    <td className="py-2.5 pr-4 font-medium text-[#1d1d1f]">{p.k}</td>
                    <td className="py-2.5 pr-4 text-[#424245]">{p.how}</td>
                    <td className="py-2.5 text-[#6e6e73]">{p.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* guide header */}
        <div id="guide" className="rounded-3xl p-7 md:p-8 text-white mb-6 scroll-mt-20" style={{ background: `linear-gradient(135deg, #1d1d1f, ${color})` }}>
          <div className="text-[12px] tracking-[.2em] opacity-80 mb-2">自助跟做手册</div>
          <h2 className="text-[24px] md:text-[28px] font-bold leading-snug mb-2">{w.no} · {w.title}</h2>
          <p className="text-[14px] opacity-90 mb-5">预计总时长 3–4 小时（可分 4 次做完）｜没有讲师也能做完：一步一步照做，每步都有「检查点」和「卡住怎么办」</p>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
            <div className="flex items-center justify-between text-[13px] mb-2">
              <span className="font-semibold">{doneCount}/{total} 步已完成</span>
              <span className="opacity-80">{pct}%{doneCount > 0 && <button onClick={reset} className="ml-3 underline underline-offset-2 hover:opacity-100 opacity-70">重置</button>}</span>
            </div>
            <div className="h-2 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full rounded-full bg-white transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        {/* steps */}
        {g.steps.map((sec, i) => <Step key={sec.n} sec={sec} color={color} done={done} onToggle={toggle} />)}

        {/* prompts */}
        <motion.div {...fade(0)} id="prompts" className="apple-card p-7 mb-6 scroll-mt-20">
          <div className="eyebrow mb-2">🔑 WorkBuddy 提示词 · 复制即用</div>
          <h2 className="text-[20px] font-bold text-[#1d1d1f] mb-1">把【】里的内容换成你的，其余原样粘贴</h2>
          <p className="text-[13.5px] text-[#6e6e73] mb-4">动嘴不动手：复制 → 粘贴到 WorkBuddy → 改【】→ 发送。卡住了统一动作：把报错原话发回去，说「请修好后继续」。</p>
          <div className="space-y-3">
            {g.prompts.map((p) => (
              <div key={p.n} className="rounded-2xl border border-[#e8e8ed] bg-[#fafafa] p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[14px] font-bold text-[#1d1d1f]">{p.n} {p.t}</div>
                  <CopyBtn text={p.p} />
                </div>
                <pre className="whitespace-pre-wrap text-[13.5px] text-[#424245] leading-relaxed font-[inherit] m-0">{p.p}</pre>
              </div>
            ))}
          </div>
        </motion.div>

        {/* evolve */}
        <motion.div {...fade(0)} className="apple-card p-7 mb-6">
          <div className="eyebrow mb-2">30 天自进化计划</div>
          <h2 className="text-[20px] font-bold text-[#1d1d1f] mb-4">工坊只管开张，长大靠这 30 天</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {g.evolve.map((e) => (
              <div key={e.d} className="rounded-2xl bg-[#f5f5f7] p-5">
                <div className="text-[13px] font-bold mb-1" style={{ color }}>{e.d}</div>
                <div className="text-[13.5px] text-[#424245] leading-relaxed">{e.t}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* accept */}
        <motion.div {...fade(0)} className="apple-card p-7 mb-6">
          <h2 className="text-[20px] font-bold text-[#1d1d1f] mb-1">交付物验收自检表</h2>
          <p className="text-[13.5px] text-[#6e6e73] mb-4">四条全打勾，这场工坊才算真正做完。</p>
          <ul className="space-y-2">
            {g.accept.map((a) => <li key={a} className="text-[14px] text-[#424245] leading-relaxed">☐ {a}</li>)}
          </ul>
        </motion.div>

        {/* handouts */}
        <motion.div {...fade(0)} className="apple-card p-7 mb-6">
          <div className="eyebrow mb-2">本页材料索引</div>
          <h2 className="text-[20px] font-bold text-[#1d1d1f] mb-4">全套课程资料</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {HANDOUTS.map((h) => (
              <div key={h.t} className="rounded-xl border border-[#e8e8ed] p-4">
                <div className="text-[14px] font-bold text-[#1d1d1f] mb-1">{h.t}</div>
                <div className="text-[12.5px] text-[#6e6e73] leading-relaxed">{h.d}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* contact */}
        <motion.div {...fade(0)} className="apple-card p-7 mb-8">
          <div className="eyebrow mb-3">报名与答疑</div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <img src="/wechat-qr.png" alt="混沌AI量化企业微信群二维码" className="w-36 h-36 rounded-xl border border-[#e5e5ea]" loading="lazy" />
            <div>
              <div className="text-[16px] font-bold text-[#1d1d1f] mb-1.5">扫码进「混沌AI量化」企业微信群</div>
              <p className="text-[13.5px] text-[#6e6e73] leading-relaxed mb-3">
                开课时间与会议链接在群公告发布；自助过程中卡住，报错截图发群里，杨老师在线接。做完的产出晒到群里，老师点评。
              </p>
              <a href={`mailto:${SITE.email}`} className="text-[14px] font-semibold text-[#e14e15] hover:text-[#1d1d1f] transition-colors">{SITE.email}</a>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <p className="text-[12px] text-[#86868b]">{COMPLIANCE}</p>
          <Link to="/workshops" className="text-[13px] font-semibold text-[#e14e15] hover:text-[#1d1d1f] transition-colors">← 回四场量工坊</Link>
        </div>
      </div>
    </div>
  )
}
