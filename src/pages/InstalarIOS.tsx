import { useEffect, useRef, useState } from 'react'

// Por que esta página existe: quem abria o convite do TestFlight direto, sem ter o app
// instalado, tocava em "Abrir" na App Store e caía numa tela que pede um código. O código
// é só para convites por e-mail; no link público basta abrir o convite DEPOIS de instalar
// o TestFlight. Por isso os botões do site e as redes sociais devem apontar para /ios,
// nunca direto para o convite.
const TESTFLIGHT_APP_URL = 'https://apps.apple.com/br/app/testflight/id899247664'
const INVITE_URL = 'https://testflight.apple.com/join/WHuhbecE'
const WHATSAPP_URL = 'https://wa.me/5511970657225'

const STEP1_KEY = 'afilaxy-ios-passo1'

function readStep1() {
  try {
    return sessionStorage.getItem(STEP1_KEY) === '1'
  } catch {
    return false
  }
}

// Eventos para medir no Clarity em qual passo as pessoas desistem.
function track(event: string) {
  const { clarity } = window as Window & { clarity?: (...args: unknown[]) => void }
  clarity?.('event', event)
}

const filled = 'bg-primary text-white shadow-md hover:bg-primary-dark'
const outlined = 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
const button = 'mt-5 block rounded-pill px-6 py-3 text-center font-semibold transition sm:inline-block sm:px-8'

export default function InstalarIOS() {
  // O site não consegue saber se o TestFlight está instalado: isto só indica que a pessoa
  // já tocou no Passo 1. Os dois botões funcionam sempre.
  const [step1Done, setStep1Done] = useState(readStep1)
  const step2Ref = useRef<HTMLElement>(null)

  // No celular o Passo 2 fica abaixo da dobra: deixa-o à vista para quando a pessoa voltar
  // da App Store, inclusive se o navegador tiver recarregado a página.
  useEffect(() => {
    if (step1Done) step2Ref.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }, [step1Done])

  const handleStep1 = () => {
    track('ios_passo1_testflight')
    setStep1Done(true)
    try {
      sessionStorage.setItem(STEP1_KEY, '1')
    } catch {
      // sem sessionStorage: o destaque só se perde se a página recarregar
    }
  }

  // Os links dos passos abrem na mesma aba de propósito: com target="_blank", o iPhone
  // pode deixar uma aba vazia na frente, e a pessoa não encontraria esta página ao voltar.
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-gray-50 to-teal-50 px-5 py-8 text-center md:py-14">
        <h1 className="text-3xl font-bold text-secondary md:text-4xl">Instale o Afilaxy no iPhone</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          São dois passos, nesta ordem. <strong className="text-secondary">Você não precisa de código.</strong>
        </p>
        <p className="mx-auto mt-3 hidden max-w-xl text-sm text-muted md:block">
          Está no computador? Abra <strong>afilaxy.com/ios</strong> no seu iPhone.
        </p>
      </section>

      <div className="mx-auto max-w-2xl space-y-5 px-5 py-8 md:py-12">
        <section className={`rounded-card border-2 bg-white p-6 shadow-sm ${step1Done ? 'border-gray-100' : 'border-primary'}`}>
          <h2 className="text-xl font-bold text-secondary">Passo 1: instale o TestFlight</h2>
          <p className="mt-2 text-muted">
            É o aplicativo gratuito da Apple para testar versões beta. Já tem? Vá direto ao Passo 2.
          </p>
          <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
            Quando terminar de instalar, <strong>não toque em “Abrir”</strong>. Volte para esta página.
          </p>
          <a href={TESTFLIGHT_APP_URL} onClick={handleStep1} className={`${button} ${step1Done ? outlined : filled}`}>
            Instalar o TestFlight
          </a>
        </section>

        <section ref={step2Ref} className={`rounded-card border-2 bg-white p-6 shadow-sm ${step1Done ? 'border-primary' : 'border-gray-100'}`}>
          <h2 className="text-xl font-bold text-secondary">Passo 2: instale o Afilaxy</h2>
          <p className="mt-2 text-muted">
            Com o TestFlight instalado, toque no botão abaixo. No TestFlight, aceite o convite e
            toque em “Instalar”.
          </p>
          <a href={INVITE_URL} onClick={() => track('ios_passo2_convite')} className={`${button} ${step1Done ? filled : outlined}`}>
            Instalar o Afilaxy
          </a>
        </section>

        <section className="rounded-card bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-secondary">Precisa de ajuda?</h2>
          <h3 className="mt-4 font-bold text-secondary">Apareceu uma tela pedindo código</h3>
          <p className="mt-1 text-muted">
            Feche essa tela, volte para esta página e toque em “Instalar o Afilaxy”, no Passo 2.
          </p>
          <h3 className="mt-4 font-bold text-secondary">Os botões não abrem a App Store ou o TestFlight</h3>
          <p className="mt-1 text-muted">
            Se você chegou pelo Instagram ou por outra rede social, abra <strong>afilaxy.com/ios</strong> no Safari.
          </p>
          <h3 className="mt-4 font-bold text-secondary">Ainda não funcionou</h3>
          <p className="mt-1 text-muted">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('ios_ajuda_whatsapp')}
              className="font-semibold text-primary hover:underline">
              Fale com a gente pelo WhatsApp
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
