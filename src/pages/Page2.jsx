import { useState } from 'react'
import { ArrowRight, Info } from 'lucide-react'
import { img_piscina, img_sala, img_aerea } from '../assets/images.js'

function maskMoney(v) {
  const n = v.replace(/\D/g,'')
  if (!n) return ''
  return 'R$ ' + (parseInt(n)/100).toLocaleString('pt-BR',{minimumFractionDigits:2})
}

function calcSimulacao(rendaStr, fgtsStr) {
  const renda = parseFloat(rendaStr.replace(/\D/g,'')) / 100 || 0
  const fgts  = parseFloat(fgtsStr.replace(/\D/g,''))  / 100 || 0
  const valorImovel = 185000 // Parque Ilha Bela

  // Subsídio baseado na faixa
  let subsidio = 0
  if (renda <= 3200)  subsidio = 55000
  else if (renda <= 5000)  subsidio = 40000
  else if (renda <= 9600)  subsidio = 15000
  else subsidio = 0

  const aFinanciar = Math.max(0, valorImovel - subsidio - fgts)
  // Taxa MCMV: Faixa 1 = 4,5% | Faixa 2 = 6,5% | Faixa 3 = 8,16% | Faixa 4 = 9,5%
  let taxa = 0.095
  if (renda <= 3200) taxa = 0.045
  else if (renda <= 5000) taxa = 0.065
  else if (renda <= 9600) taxa = 0.0816

  const meses = 420
  const r = taxa / 12
  const parcela = aFinanciar > 0
    ? Math.round(aFinanciar * r * Math.pow(1+r, meses) / (Math.pow(1+r, meses) - 1))
    : 0

  return { valorImovel, subsidio, fgts, aFinanciar, parcela, taxa }
}

export default function Page2({ onNext }) {
  const [renda, setRenda]   = useState('')
  const [fgts, setFgts]     = useState('')
  const [sim, setSim]       = useState(null)

  function simular() {
    if (!renda) return
    setSim(calcSimulacao(renda, fgts))
  }

  const f = n => n.toLocaleString('pt-BR',{style:'currency',currency:'BRL',minimumFractionDigits:0})

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <div className="prog" style={{ width:'66%' }} />

      <div className="bg-blue-600 text-white text-center text-sm py-2.5 font-medium px-4">
        🏛️ Você tem direito ao Minha Casa Minha Vida — veja como funciona
      </div>

      <div className="max-w-2xl mx-auto px-4 py-14 flex flex-col items-center">

        {/* Headline */}
        <div className="f1 w-full bg-blue-600 text-white rounded-2xl p-6 sm:p-8 mb-8 text-center">
          <h1 className="font-black text-2xl sm:text-3xl leading-tight mb-2"
            style={{ fontFamily:"'Syne',sans-serif" }}>
            O governo entra com uma parte.<br/>
            <span className="text-blue-200">O FGTS entra com outra.</span><br/>
            Você fica com o apartamento.
          </h1>
          <p className="text-white/75 text-base mt-3">
            Veja exatamente quanto você vai pagar de parcela no Parque Ilha Bela — Campos/RJ.
          </p>
        </div>

        {/* Como funciona — 4 passos */}
        <div className="f2 w-full mb-8">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5 text-center">Como funciona em 4 passos</p>
          <div className="space-y-3">
            {[
              { n:'01', t:'Governo entra com subsídio',       d:'Até R$ 55.000 abatidos direto do valor do imóvel — dinheiro que vem do governo, não do seu bolso.' },
              { n:'02', t:'Você usa o FGTS como entrada',     d:'O saldo do seu FGTS pode cobrir o restante da entrada. Trabalhadores CLT com 3+ anos têm direito.' },
              { n:'03', t:'Financia o restante pela Caixa',   d:'Parcelas calculadas sobre o saldo restante, com as menores taxas do mercado — até 420 meses.' },
              { n:'04', t:'Você recebe as chaves',            d:'Obra concluída, contrato assinado, chaves na mão. Patrimônio real no seu nome.' },
            ].map((s,i) => (
              <div key={i} className="flex gap-4 items-start bg-blue-50 border border-blue-100 rounded-xl p-4">
                <div className="bg-blue-600 text-white font-black text-sm w-10 h-10 rounded-full flex items-center justify-center shrink-0">{s.n}</div>
                <div>
                  <p className="font-bold text-gray-900 text-base" style={{ fontFamily:"'Syne',sans-serif" }}>{s.t}</p>
                  <p className="text-gray-500 text-sm mt-0.5 leading-relaxed">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SIMULADOR */}
        <div className="f2 w-full bg-gray-900 text-white rounded-2xl p-6 mb-8">
          <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-4 text-center">
            🧮 Simule sua parcela no Parque Ilha Bela
          </p>
          <div className="space-y-3 mb-4">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Renda familiar bruta</label>
              <input type="text" placeholder="R$ 3.500,00" value={renda}
                onChange={e => { setRenda(maskMoney(e.target.value)); setSim(null) }}
                className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-500 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-400 transition-colors" />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Saldo do FGTS (opcional)</label>
              <input type="text" placeholder="R$ 0,00" value={fgts}
                onChange={e => { setFgts(maskMoney(e.target.value)); setSim(null) }}
                className="w-full bg-gray-800 border border-gray-600 text-white placeholder-gray-500 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-400 transition-colors" />
            </div>
            <button onClick={simular}
              className="w-full bg-blue-500 hover:bg-blue-400 text-white font-bold py-3 rounded-lg transition-colors"
              style={{ fontFamily:"'Syne',sans-serif" }}>
              SIMULAR MINHA PARCELA
            </button>
          </div>

          {sim && (
            <div className="border-t border-gray-700 pt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-400">Valor do imóvel</span><span className="text-white">{f(sim.valorImovel)}</span></div>
              {sim.subsidio > 0 && <div className="flex justify-between"><span className="text-gray-400">(−) Subsídio MCMV</span><span className="text-green-400 font-bold">− {f(sim.subsidio)}</span></div>}
              {sim.fgts > 0 && <div className="flex justify-between"><span className="text-gray-400">(−) Seu FGTS</span><span className="text-green-400 font-bold">− {f(sim.fgts)}</span></div>}
              <div className="flex justify-between border-t border-gray-700 pt-2"><span className="text-gray-400">A financiar</span><span className="text-white">{f(sim.aFinanciar)}</span></div>
              <div className="flex justify-between text-base font-black border-t border-gray-600 pt-2">
                <span className="text-white">Parcela estimada</span>
                <span className="text-blue-300">≈ {f(sim.parcela)}/mês</span>
              </div>
              <div className="flex justify-between text-xs"><span className="text-gray-500">Taxa MCMV</span><span className="text-gray-400">{(sim.taxa*100).toFixed(2)}% a.a.</span></div>
              <p className="text-gray-500 text-xs text-center pt-2">* Simulação ilustrativa. Valores reais com análise da Caixa.</p>
            </div>
          )}
        </div>

        {/* Fotos */}
        <div className="f3 w-full mb-8">
          <div className="grid grid-cols-3 gap-2">
            {[img_piscina, img_sala, img_aerea].map((src,i) => (
              <div key={i} className="rounded-xl overflow-hidden aspect-square shadow-md">
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">Parque Ilha Bela · Campos/RJ · Elegível para todas as faixas MCMV</p>
        </div>

        {/* Diferencial */}
        <div className="f3 w-full bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-8">
          <div className="flex items-start gap-3">
            <Info size={18} className="text-blue-600 shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800 leading-relaxed">
              <strong>Atualização de abril/2026:</strong> o governo federal reajustou os limites do MCMV. Se você tentou em outro momento e não se enquadrou, pode ter mudado. Faixa 3 subiu para R$ 9.600 e Faixa 4 para R$ 13.000.
            </div>
          </div>
        </div>

        {/* Pergunta */}
        <p className="f3 text-xl sm:text-2xl font-black text-gray-900 text-center mb-8 leading-tight"
          style={{ fontFamily:"'Syne',sans-serif" }}>
          Quer que o Pedro faça uma simulação<br/>
          <span className="text-blue-600">real e personalizada pra você?</span>
        </p>

        <div className="f4 flex flex-col sm:flex-row gap-3 w-full max-w-md">
          <button onClick={onNext}
            className="flex-1 text-gray-400 border-2 border-gray-200 hover:border-blue-400 hover:text-blue-600 font-bold py-4 rounded-full transition-all text-sm">
            Quero entender mais
          </button>
          <button onClick={onNext}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
            style={{ fontFamily:"'Syne',sans-serif" }}>
            QUERO MINHA SIMULAÇÃO
            <ArrowRight size={18} />
          </button>
        </div>

        <p className="mt-6 text-gray-400 text-xs tracking-widest uppercase">Passo 2 de 3 · Simulação gratuita</p>
      </div>
    </div>
  )
}
