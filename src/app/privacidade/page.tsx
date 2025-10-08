import Image from 'next/image';
import Link from 'next/link';

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="w-full bg-[#F4F4F3] border-b border-gray-200">
        <nav className="max-w-[1600px] mx-auto px-3 lg:px-4">
          <div className="flex justify-between items-center h-24">
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/logo.webp"
                alt="Elsa Ferreira Imobiliária"
                width={200}
                height={60}
                className="h-12 w-auto"
                priority
              />
            </Link>
            <Link 
              href="/"
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-normal"
            >
              ← Voltar ao Início
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-[#776A3B] py-16 px-3 lg:px-4">
        <div className="max-w-[1200px] mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
            POLÍTICA DE PRIVACIDADE
          </h1>
          <p className="text-white text-lg">
            A Elsa Ferreira Imobiliária respeita a privacidade dos seus utilizadores e está empenhada em proteger os seus dados pessoais, nos termos do Regulamento Geral sobre a Proteção de Dados (RGPD - Regulamento (UE) 2016/679).
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-3 lg:px-4">
        <div className="max-w-[1200px] mx-auto">
          <div className="prose prose-lg max-w-none">
            {/* Section 1 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                1. Responsável pelo Tratamento de Dados
              </h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>A entidade responsável pelo tratamento dos seus dados é:</p>
                <ul className="list-none space-y-2 ml-4">
                  <li>📍 Elsa Ferreira Imobiliária</li>
                  <li>📞 +351 922 231 984</li>
                  <li>📧 imoprataconsult@gmail.com</li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                2. Finalidade da Recolha de Dados
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">Os dados pessoais recolhidos são utilizados exclusivamente para fins de:</p>
                <ul className="list-disc ml-6 space-y-3">
                  <li>Envio de comunicações comerciais e promocionais (marketing digital);</li>
                  <li>Gestão de pedidos de contacto;</li>
                  <li>Prestação de serviços imobiliários, incluindo intermediação de crédito, quando aplicável.</li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                3. Fundamento Jurídico
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">O tratamento dos dados pessoais tem por base:</p>
                <ul className="list-disc ml-6 space-y-3">
                  <li>O consentimento livre, específico, informado e explícito do titular dos dados;</li>
                  <li>O cumprimento de obrigações legais aplicáveis;</li>
                  <li>A execução de diligências pré-contratuais ou contratuais.</li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                4. Partilha de Dados com Terceiros
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p>A Elsa Ferreira Imobiliária não partilha os seus dados com terceiros, salvo quando tal for exigido por lei ou mediante consentimento prévio do titular.</p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                5. Conservação dos Dados
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p>Os dados serão conservados apenas pelo período necessário à prossecução das finalidades acima indicadas ou até que o titular dos dados exerça o seu direito ao apagamento.</p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                6. Direitos do Titular dos Dados
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">Nos termos do RGPD, o titular dos dados pode, a qualquer momento, exercer os seguintes direitos:</p>
                <ul className="list-disc ml-6 space-y-3">
                  <li>Acesso aos seus dados pessoais;</li>
                  <li>Retificação de dados inexatos ou incompletos;</li>
                  <li>Eliminação dos dados (&quot;direito a ser esquecido&quot;);</li>
                  <li>Limitação do tratamento;</li>
                  <li>Oposição ao tratamento;</li>
                  <li>Portabilidade dos dados.</li>
                </ul>
                <p className="mt-6">
                  O exercício dos direitos pode ser feito através de contacto para o email:{' '}
                  <a href="mailto:imoprataconsult@gmail.com" className="text-[#776A3B] hover:text-[#6a5f35] font-semibold">
                    imoprataconsult@gmail.com
                  </a>.
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                7. Segurança dos Dados
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p>Implementamos medidas técnicas e organizativas adequadas para proteger os seus dados pessoais contra acessos não autorizados, perda, destruição ou divulgação indevida.</p>
              </div>
            </div>

            {/* Section 8 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                8. Alterações a esta Política
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p>A Elsa Ferreira Imobiliária reserva-se o direito de alterar a presente política de privacidade a qualquer momento. As alterações serão publicadas nesta página e, se significativas, notificadas ao utilizador.</p>
              </div>
            </div>

            {/* Last Updated */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-gray-600 text-sm">
                Última atualização: Janeiro de 2025
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#EBE6DD] py-16 px-3 lg:px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 uppercase">
            TEM ALGUMA DÚVIDA?
          </h2>
          <p className="text-gray-700 text-lg mb-8">
            Se tiver questões sobre a nossa política de privacidade, entre em contacto connosco.
          </p>
          <Link
            href="/#contactos"
            className="inline-block bg-[#776A3B] text-white px-10 py-3 font-semibold hover:bg-[#6a5f35] transition-colors uppercase tracking-wide rounded-full shadow-lg hover:shadow-xl"
          >
            Contactar-nos
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2C2C] text-white py-12 px-3 lg:px-4">
        <div className="max-w-[1600px] mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Elsa Ferreira Imobiliária. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

