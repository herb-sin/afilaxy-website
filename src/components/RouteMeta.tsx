import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://afilaxy.com'

interface Meta {
  title: string
  description: string
  // Texto da prévia em redes sociais, quando difere da descrição para buscadores.
  socialDescription?: string
}

// Toda rota pública precisa estar aqui, em ROUTES (scripts/prerender.mjs) e em
// public/sitemap.xml. O build falha se uma rota de ROUTES não tiver metadados.
const META: Record<string, Meta> = {
  // Mesmos textos do index.html, que vale até o JavaScript rodar.
  '/': {
    title: 'Afilaxy - A Rede de Quem tem Asma',
    description:
      'A rede feita por e para pessoas com asma. Conecte-se, peça apoio e acompanhe seu bem-estar diário. Baixe grátis na Google Play e App Store.',
    socialDescription:
      'A rede feita por e para pessoas com asma. Conecte-se, peça apoio e acompanhe seu bem-estar diário.',
  },
  '/profissionais': {
    title: 'Para Profissionais de Saúde | Afilaxy',
    description:
      'Planos para médicos, fisioterapeutas respiratórios, psicólogos e clínicas terem perfil no app Afilaxy e alcançarem pessoas com asma fora do consultório.',
  },
  '/privacidade': {
    title: 'Política de Privacidade | Afilaxy',
    description: 'Como o Afilaxy trata os dados pessoais dos usuários, em conformidade com a LGPD.',
  },
  '/termos': {
    title: 'Termos de Uso | Afilaxy',
    description: 'Termos Gerais e Condições de Uso da plataforma Afilaxy, destinada a maiores de 18 anos.',
  },
  '/ios': {
    title: 'Instale no iPhone | Afilaxy',
    description:
      'Passo a passo para instalar a versão beta do Afilaxy no iPhone pelo TestFlight. Você não precisa de código.',
  },
  // Segue as condições da autorização do LEDAR (ver GuiaInalatorio.tsx): crédito de
  // autoria, sem sugerir parceria, e material complementar à orientação médica.
  '/guia-inalatorio': {
    title: 'Guia Prático de Dispositivos Inalatórios | Afilaxy',
    description:
      'Indicação do guia gratuito de autoria do LEDAR/UFAL Arapiraca sobre o uso de dispositivos inalatórios. Material complementar, não substitui a orientação médica.',
  },
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
}

export default function RouteMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const meta = META[path]

    // /success e endereços inexistentes: o Netlify responde com o HTML da home, então
    // é preciso remover o canonical dela e impedir a indexação.
    if (!meta) {
      document.title = 'Afilaxy'
      document.head.querySelector('link[rel="canonical"]')?.remove()
      setMeta('name', 'robots', 'noindex')
      return
    }

    const url = SITE_URL + path
    const social = meta.socialDescription ?? meta.description
    document.title = meta.title
    document.head.querySelector('meta[name="robots"]')?.remove()
    setCanonical(url)
    setMeta('name', 'description', meta.description)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', social)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', meta.title)
    setMeta('name', 'twitter:description', social)
  }, [pathname])

  return null
}
