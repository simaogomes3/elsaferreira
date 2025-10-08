import Image from 'next/image';
import Link from 'next/link';

export default function TermosPage() {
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
            TERMOS DE SERVIÇO
          </h1>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
            Termos e Condições de Utilização
          </h2>
          <p className="text-white text-lg">
            Ao aceder ao website ou utilizar os nossos serviços, o utilizador declara ter lido, compreendido e aceite os presentes Termos e Condições.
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
                1. Identificação do Prestador de Serviços
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">O presente website é operado por:</p>
                <p className="font-semibold mb-2">Elsa Ferreira Imobiliária</p>
                <ul className="list-none space-y-2 ml-4">
                  <li>📧 <a href="mailto:imoprataconsult@gmail.com" className="text-[#776A3B] hover:text-[#6a5f35] font-semibold">imoprataconsult@gmail.com</a></li>
                  <li>📞 +351 922 231 984</li>
                  <li className="mt-4">Mediadora Imobiliária licenciada pelo IMPIC, com licença n.º <strong>24379</strong></li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                2. Objeto
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">Os presentes Termos e Condições regulam o acesso e a utilização do website da Elsa Ferreira Imobiliária, bem como dos serviços prestados através do mesmo, nomeadamente:</p>
                <ul className="list-disc ml-6 space-y-3">
                  <li>Promoção de imóveis para compra, venda e arrendamento;</li>
                  <li>Apoio na mediação e negociação entre proprietários e compradores/arrendatários;</li>
                  <li>Intermediação de crédito (quando aplicável e devidamente autorizada).</li>
                </ul>
                <p className="mt-4">Ao aceder ao website ou utilizar os nossos serviços, o utilizador declara ter lido, compreendido e aceite os presentes Termos e Condições.</p>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                3. Responsabilidades do Utilizador
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">O utilizador compromete-se a:</p>
                <ul className="list-disc ml-6 space-y-3">
                  <li>Utilizar o website e os serviços da Elsa Ferreira Imobiliária de forma legal e ética;</li>
                  <li>Não utilizar o website para fins ilícitos ou fraudulentos;</li>
                  <li>Fornecer apenas informações verdadeiras, completas e atualizadas.</li>
                </ul>
                <p className="mt-4">A Elsa Ferreira Imobiliária reserva-se o direito de suspender ou restringir o acesso ao website a qualquer utilizador que viole os presentes termos.</p>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                4. Propriedade Intelectual
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">Todos os conteúdos presentes neste website (textos, imagens, logótipos, vídeos, marcas, entre outros) são propriedade da Elsa Ferreira Imobiliária ou de terceiros devidamente autorizados, estando protegidos por legislação nacional e internacional de propriedade intelectual.</p>
                <p>É estritamente proibida a reprodução, distribuição, modificação ou utilização dos conteúdos para fins comerciais sem autorização prévia e por escrito da Elsa Ferreira Imobiliária.</p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                5. Proteção de Dados Pessoais
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">A utilização deste website pode implicar o fornecimento de dados pessoais por parte do utilizador. O tratamento desses dados será feito de acordo com a nossa Política de Privacidade, em conformidade com o Regulamento (UE) 2016/679 (RGPD).</p>
                <p>
                  O utilizador pode, a qualquer momento, exercer os seus direitos de acesso, retificação, eliminação e oposição ao tratamento dos seus dados, através de pedido escrito para:{' '}
                  <a href="mailto:imoprataconsult@gmail.com" className="text-[#776A3B] hover:text-[#6a5f35] font-semibold">
                    imoprataconsult@gmail.com
                  </a>
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                6. Limitação de Responsabilidade
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">A Elsa Ferreira Imobiliária não garante que o acesso ao website será ininterrupto ou livre de erros. Embora envidemos todos os esforços para garantir que as informações publicadas sejam exatas e atualizadas, não podemos garantir a sua precisão ou completude a todo o momento.</p>
                <p>A empresa não se responsabiliza por danos diretos ou indiretos resultantes da utilização do website ou dos serviços prestados, exceto nos casos em que tal responsabilidade decorra diretamente da legislação aplicável.</p>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                7. Ligações a Sites de Terceiros
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p>O website pode conter hiperligações para websites de terceiros. A Elsa Ferreira Imobiliária não assume qualquer responsabilidade pelo conteúdo, políticas de privacidade ou práticas desses websites externos.</p>
              </div>
            </div>

            {/* Section 8 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                8. Alterações aos Termos
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p>A Elsa Ferreira Imobiliária reserva-se o direito de, a qualquer momento, alterar ou atualizar os presentes Termos e Condições. As alterações entrarão em vigor após a sua publicação no website. O uso continuado do website pelo utilizador constitui aceitação das alterações introduzidas.</p>
              </div>
            </div>

            {/* Section 9 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                9. Lei Aplicável e Foro Competente
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">Os presentes Termos e Condições regem-se pela lei portuguesa.</p>
                <p>Para a resolução de quaisquer litígios emergentes da interpretação ou aplicação dos mesmos, é competente o foro da comarca de <strong>Lisboa-Cascais</strong>, com expressa renúncia a qualquer outro.</p>
              </div>
            </div>

            {/* Section 10 */}
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                10. Contactos
              </h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">Para qualquer questão relacionada com os Termos e Condições, por favor contacte-nos através de:</p>
                <ul className="list-none space-y-2 ml-4">
                  <li>
                    📧{' '}
                    <a href="mailto:imoprataconsult@gmail.com" className="text-[#776A3B] hover:text-[#6a5f35] font-semibold">
                      imoprataconsult@gmail.com
                    </a>
                  </li>
                  <li>📞 +351 922 231 984</li>
                </ul>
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
            Se tiver questões sobre os nossos termos de serviço, entre em contacto connosco.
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

