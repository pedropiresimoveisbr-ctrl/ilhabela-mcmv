import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { img_fachada } from '../assets/images.js'

// Faixas MCMV atualizadas abril/2026
const FAIXAS = [
  { max: 3200,  faixa: '1', cor: 'bg-green-500',  desc: 'Maior subsídio do governo — até 95% do imóvel coberto. Parcelas a partir de R$ 80/mês.' },
  { max: 5000,  faixa: '2', cor: 'bg-green-600',  desc: 'Subsídio parcial + juros reduzidos. Combinando com FGTS, entrada pode ser zero.' },
  { max: 9600,  faixa: '3', cor: 'bg-blue-600',   desc: 'Sem subsídio direto, mas juros muito abaixo do mercado. Imóveis até R$ 400 mil.' },
  { max: 13000, faixa: '4', cor: 'bg-indigo-600', desc: 'Linha de crédito facilitada. Imóveis até R$ 600 mil. Juros mais baixos que qualquer banco.' },
]

function getFaixa(renda) {
  const r = parseFloat(renda.replace(/\D/g,'')) / 100
  if (r <= 3200)  return FAIXAS[0]
  if (r <= 5000)  return FAIXAS[1]
  if (r <= 9600)  return FAIXAS[2]
  if (r <= 13000) return FAIXAS[3]
  return null
}

function maskMoney(v) {
  const n = v.replace(/\D/g,'')
  if (!n) return ''
  return 'R$ ' + (parseInt(n)/100).toLocaleString('pt-BR',{minimumFractionDigits:2})
}

export default function Page1({ onNext }) {
  const [renda, setRenda] = useState('')
  const [resultado, setResultado] = useState(null)

  useEffect(() => {
    window.history.pushState(null,'',window.location.href)
    const h = () => { window.history.pushState(null,'',window.location.href); onNext() }
    window.addEventListener('popstate', h)
    return () => window.removeEventListener('popstate', h)
  }, [onNext])

  function verificar() {
    const f = getFaixa(renda)
    setResultado(f)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 relative overflow-hidden">
      <div className="prog" style={{ width:'33%' }} />

      {/* Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 opacity-10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500 opacity-10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center min-h-screen px-4 py-16">

        {/* Badge governo */}
        <div className="f1 mb-6 flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full">
          <span className="text-2xl">🏛️</span>
          <span className="text-white/80 text-sm font-medium">Programa Oficial do Governo Federal · Atualizado Abril/2026</span>
        </div>

        {/* Headline */}
        <h1 className="f2 font-black text-4xl sm:text-5xl text-center text-white leading-tight max-w-3xl mb-4"
          style={{ fontFamily:"'Syne',sans-serif" }}>
          O governo pode pagar<br/>
          <span className="text-blue-300">parte do seu apartamento.</span><br/>
          <span className="text-white/60 text-2xl sm:text-3xl font-bold">Você sabe quanto?</span>
        </h1>

        <p className="f3 text-white/70 text-lg text-center max-w-xl mb-10 leading-relaxed">
          Com o <strong className="text-white">Minha Casa Minha Vida</strong>, famílias com renda de até R$ 13.000 têm direito a condições que os bancos nunca vão te oferecer. Descubra a sua faixa agora.
        </p>

        {/* Calculadora de faixa */}
        <div className="f3 bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 sm:p-8 w-full max-w-md mb-8">
          <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-4 text-center">
            🔍 Descubra sua faixa MCMV
          </p>
          <label className="text-white/60 text-xs mb-1 block">Renda familiar bruta mensal</label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              placeholder="Ex: R$ 3.500,00"
              value={renda}
              onChange={e => { setRenda(maskMoney(e.target.value)); setResultado(null) }}
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-400 transition-colors"
            />
            <button onClick={verificar}
              className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-5 rounded-lg transition-colors text-sm">
              Ver
            </button>
          </div>
          <p className="text-white/40 text-xs text-center">Não inclua Bolsa Família, auxílio-doença ou seguro-desemprego</p>

          {resultado && (
            <div className={`mt-4 rounded-xl p-4 ${resultado.cor} text-white`}>
              <p className="font-black text-lg mb-1" style={{ fontFamily:"'Syne',sans-serif" }}>
                ✅ Você se enquadra na Faixa {resultado.faixa}!
              </p>
              <p className="text-sm text-white/90 leading-relaxed">{resultado.desc}</p>
              <p className="text-xs text-white/70 mt-2">👇 Veja como garantir seu apartamento em Campos</p>
            </div>
          )}

          {resultado === null && renda && getFaixa(renda) === null && (
            <div className="mt-4 rounded-xl p-4 bg-amber-500/20 border border-amber-500/40 text-amber-300">
              <p className="font-bold text-sm">Renda acima de R$ 13.000</p>
              <p className="text-xs mt-1 text-amber-300/80">O MCMV atende até R$ 13.000. Mas o Pedro pode te indicar outras linhas de financiamento com boas condições.</p>
            </div>
          )}
        </div>

        {/* Tabela de faixas */}
        <div className="f3 w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-5 mb-8">
          <p className="text-white/50 text-xs uppercase tracking-widest mb-4 text-center font-bold">Faixas MCMV 2026 — atualizadas</p>
          <div className="space-y-2">
            {[
              { f:'Faixa 1', r:'Até R$ 3.200',     b:'bg-green-500',  s:'Subsídio de até 95%' },
              { f:'Faixa 2', r:'Até R$ 5.000',     b:'bg-green-600',  s:'Subsídio parcial' },
              { f:'Faixa 3', r:'Até R$ 9.600',     b:'bg-blue-600',   s:'Juros reduzidos' },
              { f:'Faixa 4', r:'Até R$ 13.000',    b:'bg-indigo-600', s:'Crédito facilitado' },
            ].map((f,i) => (
              <div key={i} className="flex items-center gap-3">
                <span className={`${f.b} text-white text-xs font-bold px-2.5 py-1 rounded-full shrink-0 min-w-[64px] text-center`}>{f.f}</span>
                <span className="text-white/70 text-sm flex-1">{f.r}</span>
                <span className="text-white/40 text-xs">{f.s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Foto */}
        <div className="f3 w-full max-w-md rounded-xl overflow-hidden border border-white/15 shadow-2xl mb-8">
          <img src={img_fachada} alt="Parque Ilha Bela" className="w-full object-cover aspect-video" />
          <div className="bg-white/10 px-4 py-2 text-xs text-white/50 text-center">
            Parque Ilha Bela · Campos dos Goytacazes/RJ · Apto para MCMV
          </div>
        </div>

        {/* Bullets */}
        <div className="f3 w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-5 mb-8">
          {[
            'Subsídio de até R$ 55.000 direto do governo',
            'Use seu FGTS como entrada — sem tirar do bolso',
            'Parcelas que cabem no salário — até 420 meses',
            'Você pode compor renda com até 3 pessoas',
            'Análise de crédito rápida, via Caixa Econômica',
          ].map((b,i) => (
            <div key={i} className="flex items-start gap-2.5 py-2 border-b border-white/10 last:border-0">
              <CheckCircle2 size={16} className="text-blue-400 shrink-0 mt-0.5" />
              <span className="text-white/80 text-sm">{b}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button onClick={onNext}
          className="f4 group flex items-center gap-3 bg-blue-500 hover:bg-blue-400 text-white font-black text-xl px-10 py-5 rounded-full shadow-[0_0_40px_rgba(59,130,246,.45)] transition-all hover:scale-105 active:scale-95"
          style={{ fontFamily:"'Syne',sans-serif" }}>
          VER SE TENHO DIREITO
          <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="mt-5 text-white/30 text-xs tracking-widest uppercase">
          Passo 1 de 3 · Gratuito e sem compromisso
        </p>
      </div>
    </div>
  )
}
