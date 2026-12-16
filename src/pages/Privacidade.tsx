import { Link } from 'react-router-dom'

export default function Privacidade() {
  return (
    <div className="pt-24">
      <section className="bg-gradient-to-br from-gray-50 to-teal-50 py-16 text-center">
        <h1 className="text-4xl font-bold text-secondary">Política de Privacidade</h1>
        <p className="mt-2 text-muted">AFILAXY — Última atualização: dezembro de 2026</p>
      </section>

      <section className="py-16">
        <article className="prose prose-slate mx-auto max-w-3xl px-5">

          <h2 className="mt-8 text-2xl font-bold text-secondary">1. Quem Somos</h2>
          <p>
            A AFILAXY, serviço prestado por Herbert Jung Sin, inscrito no CPF/MF sob o nº 360.537.008-00,
            residente em São Paulo – SP, é a controladora dos dados pessoais tratados no âmbito desta
            Política, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD).
          </p>
          <p>
            Esta Política aplica-se a todos os serviços da AFILAXY: aplicativo móvel Android,
            aplicativo móvel iOS e Portal de Profissionais de Saúde (web).
          </p>

          <h2 className="mt-8 text-2xl font-bold text-secondary">2. Quais Dados Coletamos e Para Quê</h2>

          <h3 className="mt-4 text-lg font-semibold text-secondary">2.1 Dados de Cadastro</h3>
          <p>Dados pessoais comuns coletados no cadastro e uso da plataforma:</p>
          <ul className="list-disc space-y-1 pl-6 text-muted">
            <li><strong>Nome completo</strong> — identificação da conta e personalização</li>
            <li><strong>Endereço de e-mail</strong> — acesso à conta e comunicações</li>
            <li><strong>Foto de perfil</strong> — exibição para Helpers durante emergência (opcional)</li>
            <li><strong>Telefone</strong> — contato e funcionalidades de segurança (opcional)</li>
          </ul>
          <p className="text-sm text-muted">Autenticação disponível por e-mail e senha, Google Sign-In ou Apple Sign-In.</p>

          <h3 className="mt-4 text-lg font-semibold text-secondary">2.2 Perfil Médico Autodeclarado</h3>
          <p>
            O Usuário pode, facultativamente, preencher seu Perfil Médico com as seguintes
            informações, utilizadas como fatores de ponderação no Índice de Bem-Estar e Risco:
          </p>
          <ul className="list-disc space-y-1 pl-6 text-muted">
            <li>Tipo sanguíneo</li>
            <li>Alergias conhecidas</li>
            <li>Medicações em uso</li>
            <li>Condições médicas</li>
            <li>Crises graves de asma</li>
          </ul>
          <p>
            Também são opcionais o ano de nascimento, que mostra a idade no relatório de saúde do
            próprio Usuário, e o sexo, o estado e o município, usados somente em pesquisa, se
            autorizada (seção 2.10).
          </p>
          <div className="rounded-md bg-amber-50 p-4 text-sm text-amber-800 not-prose my-4">
            <strong>Atenção:</strong> estes dados constituem dados pessoais sensíveis nos termos do
            art. 5º, II da LGPD. Seu tratamento é realizado exclusivamente com base no consentimento
            expresso do Usuário (art. 11, I da LGPD), prestado no momento do preenchimento. O
            consentimento pode ser revogado a qualquer tempo mediante exclusão do Perfil Médico nas
            configurações da conta.
          </div>
          <p>
            Todas as informações são autodeclaradas pelo próprio Usuário. A AFILAXY não verifica,
            valida nem atesta clinicamente nenhuma informação do Perfil Médico.
          </p>

          <h3 className="mt-4 text-lg font-semibold text-secondary">2.3 Contato de Emergência</h3>
          <p>
            Nome, telefone e tipo de relacionamento do contato de emergência, informados
            voluntariamente pelo Usuário. Utilizados exclusivamente para fins de segurança na
            funcionalidade de apoio P2P.
          </p>

          <h3 className="mt-4 text-lg font-semibold text-secondary">2.4 Check-ins de Bem-Estar</h3>
          <ul className="list-disc space-y-1 pl-6 text-muted">
            <li><strong>Respostas binárias de bem-estar</strong> — bem-estar subjetivo autodeclarado, para acompanhamento e cálculo do Índice</li>
            <li><strong>AQI, temperatura e umidade</strong> — dados ambientais para contextualização do check-in</li>
            <li><strong>Data, hora e período</strong> — matinal ou noturno, para registro histórico</li>
          </ul>
          <p>
            O Usuário também pode responder, a cada quatro semanas, ao Teste de Controle da Asma
            (ACT). As respostas e a pontuação são guardadas na conta para acompanhamento e para o
            relatório de saúde do próprio Usuário.
          </p>

          <h3 className="mt-4 text-lg font-semibold text-secondary">2.5 Índice de Bem-Estar e Risco</h3>
          <p>
            Dado derivado calculado a partir dos check-ins, do Perfil Médico autodeclarado, dos
            dados ambientais, do histórico de pedidos de ajuda e de fatores sazonais. Os snapshots
            diários são armazenados individualmente por Usuário para permitir acompanhamento histórico.
          </p>

          <h3 className="mt-4 text-lg font-semibold text-secondary">2.6 Geolocalização</h3>
          <ul className="list-disc space-y-1 pl-6 text-muted">
            <li>
              <strong>Localização precisa do solicitante (GPS)</strong> — coletada ao criar um pedido
              de ajuda P2P; compartilhada somente com o Helper que aceitou o pedido; ao encerrar o
              pedido, é reduzida à região (~1 km)
            </li>
            <li>
              <strong>Localização aproximada do pedido (~100 m)</strong> — enquanto o pedido estiver
              ativo, fica disponível a usuários autenticados do app, sem o nome do solicitante, para
              avisar Helpers próximos; apagada ao encerrar o pedido
            </li>
            <li>
              <strong>Localização precisa enviada no chat</strong> — somente quando o solicitante ou o
              Helper toca no botão para compartilhá-la, com o pedido ativo; visível somente para o
              outro participante do chat; as coordenadas são apagadas ao encerrar o pedido e fica só o
              aviso de que foi enviada
            </li>
            <li>
              <strong>Localização aproximada do Helper (~100 m)</strong> — coletada enquanto o Modo
              Ajudante estiver ligado, inclusive em segundo plano; não é exibida a outros usuários (o
              solicitante vê só o primeiro nome e a distância aproximada); apagada ao desligar o Modo
              Ajudante
            </li>
            <li>
              <strong>Localização aproximada para dados ambientais (~100 m)</strong> — utilizada para
              consulta de AQI e clima junto a WAQI e OpenMeteo, sem identificação individual; não
              armazenada
            </li>
          </ul>
          <p>
            Após o encerramento do pedido, a região aproximada (~1 km) permanece no histórico de
            pedidos do Usuário até a exclusão da conta.
          </p>
          <p>A AFILAXY não realiza rastreamento contínuo da localização do Usuário fora dos contextos acima.</p>

          <h3 className="mt-4 text-lg font-semibold text-secondary">2.7 Histórico de Pedidos de Ajuda</h3>
          <p>
            Contadores agregados de pedidos de ajuda realizados pelo Usuário (total e por período),
            utilizados como fator no cálculo do Índice de Bem-Estar e Risco.
          </p>

          <h3 className="mt-4 text-lg font-semibold text-secondary">2.8 Dados de Navegação e Técnicos</h3>
          <p>
            Endereço IP, versão do sistema operacional, modelo do dispositivo, token FCM (para
            notificações push), logs de acesso e sessão. Utilizados para segurança, diagnóstico
            técnico e melhoria dos serviços.
          </p>

          <h3 className="mt-4 text-lg font-semibold text-secondary">2.9 Profissionais Interessados (formulário do site)</h3>
          <p>
            Ao demonstrar interesse em ser parceiro pela página de Profissionais, coletamos nome,
            e-mail, telefone, CRM ou CNPJ, plano e especialidade informados no formulário. Esses
            dados são usados apenas para entrarmos em contato sobre a parceria. Para evitar envios
            abusivos, o endereço IP é usado de forma transformada (não reversível) para limitar o
            número de envios por dia, sem armazenamento do IP original.
          </p>

          <h3 className="mt-4 text-lg font-semibold text-secondary">2.10 Pesquisa Científica (opcional)</h3>
          <p>
            A participação é desligada por padrão e depende de consentimento específico do Usuário.
            Quem autoriza permite o uso dos seguintes dados em pesquisas sobre asma e no
            desenvolvimento de modelos de previsão de crises: check-ins, testes de controle da asma
            (ACT), índices de risco, pedidos de ajuda (com a região de ~1 km e o contexto ambiental),
            ano de nascimento, sexo, estado e município, e as comorbidades, alergias e crises graves
            marcadas no Perfil Médico.
          </p>
          <p>
            Esses dados são <strong>pseudonimizados</strong>: saem identificados por um código, sem
            nome, e-mail, telefone, mensagens, textos livres do perfil ou localização precisa. Não são
            dados anônimos, porque o código ainda permite à AFILAXY relacioná-los ao Usuário; por isso
            continuam protegidos pela LGPD como dados pessoais sensíveis. Fora da equipe de pesquisa,
            são divulgados somente resultados agregados, sem identificação individual.
          </p>
          <p>
            Recusar ou revogar não altera o acesso ao aplicativo. A revogação pode ser feita a qualquer
            momento, no Android em Perfil &gt; Privacidade e conta e no iOS em Configurações &gt;
            Privacidade, e impede o uso dos dados em novas extrações. O Usuário também pode pedir a
            eliminação dos dados já extraídos pelo canal da seção 12.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-secondary">3. Base Legal para o Tratamento</h2>
          <ul className="list-disc space-y-1 pl-6 text-muted">
            <li><strong>Dados de cadastro e navegação</strong> — execução de contrato (art. 7º, V) e legítimo interesse (art. 7º, IX)</li>
            <li><strong>Perfil Médico autodeclarado</strong> — consentimento expresso do titular (art. 11, I)</li>
            <li><strong>Check-ins de bem-estar</strong> — execução de contrato (art. 7º, V)</li>
            <li><strong>Geolocalização em emergências</strong> — consentimento (art. 7º, I) e proteção da vida (art. 7º, VIII)</li>
            <li><strong>Dados pseudonimizados para pesquisa</strong> (opcional, seção 2.10) — consentimento específico do titular (art. 11, I)</li>
            <li><strong>Estatísticas anonimizadas e agregadas</strong> — não são dados pessoais (art. 12)</li>
            <li><strong>Profissionais interessados</strong> — procedimentos preliminares a contrato, a pedido do titular (art. 7º, V)</li>
          </ul>

          <h2 className="mt-8 text-2xl font-bold text-secondary">4. Compartilhamento de Dados</h2>
          <p>
            A AFILAXY <strong>não comercializa</strong> dados pessoais de seus Usuários.
            O compartilhamento ocorre exclusivamente nas seguintes situações:
          </p>
          <ul className="list-disc space-y-1 pl-6 text-muted">
            <li><strong>Participantes da emergência</strong> — durante emergência P2P ativa, o nome e a localização do solicitante são compartilhados com o Helper que aceitou o pedido. Solicitante e Helper também podem, por decisão própria, enviar sua localização precisa um ao outro pelo chat. As coordenadas precisas deixam de estar disponíveis quando o pedido é encerrado (seção 2.6)</li>
            <li><strong>Profissional de Saúde vinculado</strong> — dados de bem-estar são compartilhados com o Profissional cadastrado no Portal, mediante consentimento expresso e revogável do Usuário</li>
            <li><strong>Processadores de dados</strong> — serviços de infraestrutura que tratam dados em nome da AFILAXY sob obrigações contratuais de confidencialidade (detalhados na seção 5)</li>
            <li><strong>Autoridades competentes</strong> — em cumprimento de ordem judicial ou determinação legal</li>
            <li><strong>Pesquisa e saúde pública</strong> — somente resultados anonimizados e agregados, sem identificação individual. Os dados pseudonimizados da seção 2.10 ficam restritos à equipe de pesquisa</li>
          </ul>

          <h2 className="mt-8 text-2xl font-bold text-secondary">5. Processadores Terceiros</h2>
          <ul className="list-disc space-y-1 pl-6 text-muted">
            <li>
              <strong>Firebase / Google LLC</strong> — autenticação, banco de dados em nuvem e
              notificações push (FCM). Recebe dados de conta, check-ins, perfil, localização (seção 2.6)
              e tokens de sessão.
            </li>
            <li>
              <strong>Gmail / Google LLC</strong> — envio, à própria AFILAXY, do aviso de cada novo
              profissional interessado. Recebe os dados informados no formulário de Profissionais.
            </li>
            <li>
              <strong>WAQI (World Air Quality Index)</strong> — dados de qualidade do ar (AQI).
              Recebe localização aproximada (~100 m).
            </li>
            <li>
              <strong>OpenMeteo</strong> — dados meteorológicos. Recebe localização aproximada
              (~100 m).
            </li>
            <li>
              <strong>Ahrefs Web Analytics</strong> — estatísticas de audiência do site institucional
              (afilaxy.com). Não usa cookies e não coleta dados pessoais identificáveis.
            </li>
            <li>
              <strong>Microsoft Clarity</strong> — gravação de sessões e mapas de calor de uso do site
              institucional (afilaxy.com), para entender como os visitantes navegam pela página. Usa
              cookies e mascara automaticamente campos de formulário e conteúdo sensível.
            </li>
          </ul>
          <p>WAQI e OpenMeteo não recebem a identificação da conta, dados do Perfil Médico autodeclarado nem a localização precisa do Usuário.</p>

          <h2 className="mt-8 text-2xl font-bold text-secondary">6. Segurança das Informações</h2>
          <ul className="list-disc space-y-1 pl-6 text-muted">
            <li>Criptografia de dados em trânsito (TLS/HTTPS) e em repouso (infraestrutura Firebase/GCP)</li>
            <li>Senhas armazenadas com hash criptográfico não reversível</li>
            <li>Controle de acesso por perfil de usuário com regras de segurança no banco de dados</li>
            <li>Acesso ao Perfil Médico restrito ao próprio Usuário e, mediante consentimento, ao Profissional de Saúde vinculado e ao uso em pesquisa descrito na seção 2.10</li>
            <li>Chat de emergência acessível exclusivamente pelo solicitante e pelo Helper da sessão</li>
            <li>Monitoramento de acessos e logs de auditoria</li>
          </ul>
          <p>
            O Usuário é responsável por manter suas credenciais confidenciais e por notificar
            imediatamente a AFILAXY em caso de suspeita de uso não autorizado pelo canal{' '}
            <strong>afilaxy@gmail.com</strong>.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-secondary">7. Retenção de Dados</h2>
          <ul className="list-disc space-y-1 pl-6 text-muted">
            <li><strong>Dados de cadastro e perfil</strong> — até a exclusão da conta</li>
            <li><strong>Perfil Médico autodeclarado</strong> — até revogação do consentimento ou encerramento da conta</li>
            <li><strong>Check-ins e Índice de Bem-Estar</strong> — pelo período de vigência da conta</li>
            <li><strong>Localização precisa em emergências</strong> — até o encerramento do pedido</li>
            <li><strong>Região do pedido de ajuda (~1 km)</strong> — até a exclusão da conta</li>
            <li><strong>Localização do Modo Ajudante (~100 m)</strong> — até desligar o Modo Ajudante</li>
            <li><strong>Dados de navegação e logs</strong> — até 6 meses</li>
            <li><strong>Dados pseudonimizados para pesquisa</strong> — enquanto durar a pesquisa ou até o pedido de eliminação pelo Usuário (seção 2.10)</li>
            <li><strong>Estatísticas anonimizadas e agregadas</strong> — indefinidamente (não permitem identificação)</li>
          </ul>

          <h2 className="mt-8 text-2xl font-bold text-secondary">8. Dados Biométricos (HealthKit e Health Connect)</h2>
          <p>
            A versão atual da plataforma <strong>não coleta</strong> dados biométricos clínicos.
            As integrações com HealthKit (iOS) e Health Connect (Android) — que permitiriam leitura
            de frequência cardíaca, SpO₂, dados de sono e taxa respiratória — estão{' '}
            <strong>desabilitadas</strong>. Ambas as plataformas retornam{' '}
            <code>isAvailable() = false</code>.
          </p>
          <p>
            Essas integrações poderão ser reativadas futuramente, mediante regularização da pessoa
            jurídica, obtenção de aprovação nas respectivas plataformas e comunicação prévia aos
            Usuários com atualização desta Política.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-secondary">9. Menores de Idade</h2>
          <p>
            A plataforma AFILAXY é destinada exclusivamente a maiores de 18 (dezoito) anos, que
            declaram essa condição ao se cadastrar. A AFILAXY não coleta intencionalmente dados de
            menores de idade. Se tomarmos conhecimento de que um menor de 18 anos se cadastrou,
            procederemos à exclusão da conta e dos dados correspondentes.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-secondary">10. Notificações Push</h2>
          <p>
            A AFILAXY envia notificações push para lembretes de check-in, alertas de bem-estar e
            risco, notificações de emergência (pedidos de ajuda próximos) e comunicações do serviço.
            O Usuário pode desativar as notificações nas configurações do seu dispositivo a qualquer
            momento, sem prejuízo ao uso das demais funcionalidades.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-secondary">11. Seus Direitos como Titular (LGPD — art. 18)</h2>
          <p>Você tem os seguintes direitos sobre seus dados pessoais, exercíveis mediante solicitação ao canal de atendimento indicado na seção 12:</p>
          <ul className="list-disc space-y-1 pl-6 text-muted">
            <li>Confirmação da existência de tratamento</li>
            <li>Acesso aos dados que mantemos sobre você</li>
            <li>Correção de dados incompletos, inexatos ou desatualizados</li>
            <li>Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados irregularmente</li>
            <li>Portabilidade dos dados a outro fornecedor</li>
            <li>Eliminação dos dados tratados com base em consentimento (incluindo o Perfil Médico)</li>
            <li>Informação sobre compartilhamento com terceiros</li>
            <li>Revogação do consentimento a qualquer tempo, sem prejuízo à licitude do tratamento anterior</li>
          </ul>
          <p>Responderemos às solicitações em até 15 (quinze) dias úteis.</p>

          <h2 className="mt-8 text-2xl font-bold text-secondary">12. Encarregado (DPO) e Canais de Atendimento</h2>
          <p><strong>Encarregado pelo Tratamento de Dados (DPO):</strong> Herbert Jung Sin</p>
          <p>
            Para exercer seus direitos, solicitar informações ou registrar reclamações:{' '}
            <strong>afilaxy@gmail.com</strong>
          </p>
          <p>
            <strong>Autoridade Nacional de Proteção de Dados (ANPD):</strong>{' '}
            <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              gov.br/anpd
            </a>{' '}
            — para reclamações não resolvidas diretamente com a AFILAXY.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-secondary">13. Alterações nesta Política</h2>
          <p>
            A AFILAXY se reserva o direito de atualizar esta Política periodicamente. Alterações
            relevantes serão comunicadas com antecedência mínima de 15 (quinze) dias por notificação
            no aplicativo ou por e-mail. O uso continuado da plataforma após a data de vigência das
            alterações constitui concordância com a nova versão.
          </p>

          <h2 className="mt-8 text-2xl font-bold text-secondary">14. Legislação Aplicável</h2>
          <p>
            Esta Política é regida pela legislação brasileira, em especial pela Lei nº 13.709/2018
            (LGPD) e pelo Código de Defesa do Consumidor (Lei nº 8.078/1990). Controvérsias serão
            dirimidas no foro da Comarca de São Paulo – SP.
          </p>

          <hr className="my-8" />
          <p className="text-sm italic text-muted">
            Para mais informações, consulte os{' '}
            <Link to="/termos" className="text-primary hover:underline">Termos de Uso</Link>.
          </p>
        </article>
      </section>
    </div>
  )
}
