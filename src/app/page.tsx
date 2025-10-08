'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Properties data
  const properties = [
    {
      id: 1,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '380.000',
      description: 'Apresentamos este magnífico apartamento T4, situado no 1.º andar de um prédio novo com elevador, no coração do Montijo. Um imóvel pensado para oferecer o máximo conforto e qualidade de vida para toda a família.'
    },
    {
      id: 2,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '425.000',
      description: 'Deslumbrante apartamento T3 totalmente remodelado, localizado numa zona prime de Lisboa. Com acabamentos de luxo e varandas panorâmicas, este imóvel oferece conforto e elegância incomparáveis.'
    },
    {
      id: 3,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '520.000',
      description: 'Moradia T4 moderna com jardim privativo e piscina, situada em condomínio fechado. Espaços amplos, garagem para 2 carros e cozinha totalmente equipada. Perfeita para quem procura tranquilidade e privacidade.'
    },
    {
      id: 4,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '295.000',
      description: 'Apartamento T2 renovado com vista rio, localizado numa zona histórica e vibrante. Com muita luz natural, varanda espaçosa e a poucos minutos de todas as comodidades. Ideal para jovens casais ou investimento.'
    },
    {
      id: 5,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '680.000',
      description: 'Penthouse T5 de luxo com terraço privativo de 80m², localizado em zona premium. Vista deslumbrante para a cidade, acabamentos premium e acesso exclusivo a ginásio e spa no condomínio.'
    },
    {
      id: 6,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '350.000',
      description: 'Moradia T3 em banda com quintal, garagem e excelente exposição solar. Localizada numa zona calma e familiar, próxima de escolas e transportes. Uma excelente oportunidade para quem procura espaço e qualidade.'
    }
  ];

  // Simple carousel functions
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex + 3 >= properties.length ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? Math.max(0, properties.length - 3) : prevIndex - 1
    );
  };

  // Get visible properties
  const getVisibleProperties = () => {
    return properties.slice(currentIndex, currentIndex + 3);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="w-full bg-[#F4F4F3] border-b border-gray-200">
        <nav className="max-w-[1600px] mx-auto px-3 lg:px-4">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <div className="flex-shrink-0 mr-12 lg:mr-20">
              <Image
                src="/logo.webp"
                alt="Elsa Ferreira Imobiliária"
                width={200}
                height={60}
                className="h-12 w-auto"
                priority
              />
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#inicio" className="text-gray-900 hover:text-gray-600 transition-colors text-sm font-normal">
                Início
              </a>
              <a href="#casas" className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-normal">
                Casas
              </a>
              <a href="#servicos" className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-normal">
                Serviços
              </a>
              <a href="#sobre" className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-normal">
                Sobre nós
              </a>
              <a href="#contactos" className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-normal">
                Contactos
          </a>
          <a
                href="#contactos" 
                className="bg-[#776A3B] text-white px-6 py-2.5 text-sm font-medium hover:bg-[#6a5f35] transition-colors uppercase tracking-wide rounded-full"
              >
                AGENDAMENTO
          </a>
        </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-gray-900 focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 border-t border-gray-200 mt-2 pt-4">
              <a href="#inicio" className="block py-2 text-gray-900 hover:text-gray-600 text-sm">Início</a>
              <a href="#casas" className="block py-2 text-gray-700 hover:text-gray-900 text-sm">Casas</a>
              <a href="#servicos" className="block py-2 text-gray-700 hover:text-gray-900 text-sm">Serviços</a>
              <a href="#sobre" className="block py-2 text-gray-700 hover:text-gray-900 text-sm">Sobre nós</a>
              <a href="#contactos" className="block py-2 text-gray-700 hover:text-gray-900 text-sm">Contactos</a>
              <a href="#contactos" className="block mt-4 bg-[#776A3B] text-white px-6 py-2.5 text-sm text-center uppercase rounded-full">
                AGENDAMENTO
              </a>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="bg-[#776A3B] min-h-[calc(100vh-96px)]">
        <div className="max-w-[1600px] mx-auto px-3 lg:px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-96px)]">
            {/* Left Column - Text */}
            <div className="py-16 lg:py-24 lg:pr-8">
              <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                DESCUBRA A SUA<br />
                CASA DE SONHOS
              </h1>
              <p className="text-white text-base md:text-lg mb-10 leading-relaxed">
                Bem-vindo à nossa plataforma imobiliária, onde a experiência se alia a um serviço focado no cliente. Encontre a sua casa ideal com confiança. Temos anos de experiência no setor e compromisso de excelência.
              </p>
              <Link href="/imoveis" className="inline-block bg-[#EBE6DD] text-gray-900 px-8 py-3 text-sm font-medium hover:bg-white transition-colors uppercase tracking-wide rounded-full">
                SABER MAIS
              </Link>
            </div>

            {/* Right Column - Image */}
            <div className="relative h-[400px] lg:h-[600px] w-full">
          <Image
                src="https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/1740593347.715603-KAVKVMZTQFTKDGLHIAJX/imgg-gi3-fzpw_x58.png"
                alt="Interior moderno com sofá e decoração elegante"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Latest Entries Carousel Section */}
      <section id="casas" className="py-20 px-3 lg:px-4 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-16 text-center uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Últimas Entradas
          </h2>
          
          <div className="relative">
            {/* Navigation Arrows - Hidden on Mobile */}
            <button
              onClick={prevSlide}
              className="hidden lg:block absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg hover:shadow-xl p-3 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer"
              type="button"
            >
              <svg className="w-6 h-6 text-[#776A3B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              className="hidden lg:block absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg hover:shadow-xl p-3 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer"
              type="button"
            >
              <svg className="w-6 h-6 text-[#776A3B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Mobile: Static Grid with first 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
              {properties.slice(0, 3).map((property) => (
                <div key={property.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={property.image}
                      alt={`Propriedade ${property.id}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col h-full">
                    <p className="text-3xl font-bold text-[#776A3B] mb-4">
                      {property.price} €
                    </p>
                    <p className="text-gray-700 text-sm leading-relaxed flex-grow">
                      {property.description}
                    </p>
                    <Link href={`/imoveis/${property.id}`} className="block mt-6 w-full bg-[#776A3B] text-white py-3 px-6 rounded-full hover:bg-[#6a5f35] transition-colors uppercase text-sm font-medium tracking-wide text-center">
                      Ver Detalhes
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop: Carousel */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-6 px-16">
              {getVisibleProperties().map((property) => (
                <div key={property.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={property.image}
                      alt={`Propriedade ${property.id}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col h-full">
                    <p className="text-3xl font-bold text-[#776A3B] mb-4">
                      {property.price} €
                    </p>
                    <p className="text-gray-700 text-sm leading-relaxed flex-grow">
                      {property.description}
                    </p>
                    <Link href={`/imoveis/${property.id}`} className="block mt-6 w-full bg-[#776A3B] text-white py-3 px-6 rounded-full hover:bg-[#6a5f35] transition-colors uppercase text-sm font-medium tracking-wide text-center">
                      Ver Detalhes
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Indicators - Hidden on Mobile */}
            <div className="hidden lg:flex justify-center mt-8 space-x-2">
              {Array.from({ length: Math.ceil(properties.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index * 3)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    Math.floor(currentIndex / 3) === index ? 'bg-[#776A3B]' : 'bg-gray-300'
                  }`}
                  type="button"
                />
              ))}
            </div>
          </div>

          {/* Ver Mais Button */}
          <div className="flex justify-center mt-12">
            <Link
              href="/imoveis"
              className="bg-[#776A3B] text-white px-12 py-4 text-sm font-semibold hover:bg-[#6a5f35] transition-colors uppercase tracking-widest inline-block rounded-full shadow-lg hover:shadow-xl"
            >
              VER MAIS
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 px-3 lg:px-4 bg-[#776A3B]">
        <div className="max-w-[1600px] mx-auto">
          {/* Section Title */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-12 text-center uppercase tracking-wider" style={{ fontFamily: 'var(--font-montserrat)' }}>
            SERVIÇO ESPECIALIZADO
          </h2>
          
          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Image */}
            <div className="relative h-[400px] lg:h-[600px] w-full">
              <Image
                src="https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/1740593347.808367-PBARVABSNOPUSLSWDSBG/imgg-gi3-jp73z66f.png"
                alt="Interior moderno com bancada de mármore"
                fill
                className="object-cover"
              />
            </div>

            {/* Right Column - Text */}
            <div className="text-white space-y-6">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 uppercase leading-tight" style={{ fontFamily: 'var(--font-montserrat)' }}>
                DE ZERO A CHAVES NA MÃO
              </h3>
              
              <p className="text-base lg:text-lg leading-relaxed">
              Na nossa agência imobiliária, cada cliente é único — e o nosso serviço reflete isso mesmo. Acompanhamos todo o processo, desde a procura do imóvel ideal, de acordo com os seus critérios, até ao momento em que recebe as chaves na mão.
            </p>
              
              <p className="text-base lg:text-lg leading-relaxed">
              Conte com uma equipa dedicada que trata de tudo por si: seleção de imóveis, visitas, negociação, formalização do negócio e intermediação de crédito, sempre com total transparência, profissionalismo e atenção aos detalhes.
            </p>
              
              <p className="text-base lg:text-lg leading-relaxed font-bold">
              Poupe tempo, evite complicações e descubra como é simples comprar casa com o apoio certo.
            </p>

              <p className="text-base lg:text-lg leading-relaxed pt-4">
                Entre em contacto connosco e dê o primeiro passo rumo à sua nova casa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="servicos-detalhados" className="py-20 px-3 lg:px-4 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-16 text-center uppercase tracking-wider" style={{ fontFamily: 'var(--font-montserrat)' }}>
            NOSSOS SERVIÇOS
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w"
                  alt="Compra e venda de imóveis"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">Compra e venda de imóveis</h3>
                <ul className="space-y-3 text-gray-700 text-sm leading-relaxed">
                  <li>• Acompanhamento na compra ou venda de imóveis residenciais e/ou comerciais.</li>
                  <li>• Seleção personalizada de imóveis de acordo com o perfil e objetivos do cliente.</li>
                  <li>• Negociação e gestão de propostas até ao fecho do negócio.</li>
                </ul>
              </div>
            </div>

            {/* Service 2 */}
            <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/1740593347.808367-PBARVABSNOPUSLSWDSBG/imgg-gi3-jp73z66f.png"
                  alt="Gestão de processo e Documentação"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">Gestão de processo e Documentação</h3>
                <ul className="space-y-3 text-gray-700 text-sm leading-relaxed">
                  <li>• Tratamos de tudo: Apoio integral na parte legal da transação (ex: escritura, registo, documentação).</li>
                  <li>• Verificação de conformidade legal dos imóveis.</li>
                </ul>
              </div>
            </div>

            {/* Service 3 */}
            <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/1740593347.715603-KAVKVMZTQFTKDGLHIAJX/imgg-gi3-fzpw_x58.png"
                  alt="Apoio ao crédito habitação"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">Apoio ao crédito habitação</h3>
                <ul className="space-y-3 text-gray-700 text-sm leading-relaxed">
                  <li>• Apoio no acesso a crédito habitação através de parceiros certificados.</li>
                  <li>• Mediação com instituições bancárias, simulação e aconselhamento financeiro.</li>
                </ul>
              </div>
            </div>

            {/* Service 4 */}
            <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/1740593347.72408-MYKGFPFZXRAIENXAGBET/imgg-gi3-jidl9f3u.png"
                  alt="Acompanhamento personalizado"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">Acompanhamento personalizado</h3>
                <ul className="space-y-3 text-gray-700 text-sm leading-relaxed">
                  <li>• Entendimento profundo das necessidades individuais de cada cliente.</li>
                  <li>• Apoio na tomada de decisões imobiliárias com base em contexto de vida e objetivos pessoais.</li>
                  <li>• Presença em todas as fases do processo: desde o primeiro contacto até à entrega das chaves.</li>
                </ul>
              </div>
            </div>

            {/* Service 5 */}
            <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/1740593347.742767-PCUKFUGJLBQGDPCXNCTL/imgg-gi3-suvaf1kd.png"
                  alt="Especialistas no mercado local"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">Especialistas no mercado local</h3>
                <ul className="space-y-3 text-gray-700 text-sm leading-relaxed">
                  <li>• Atuação com foco na proximidade, transparência e ética profissional.</li>
                  <li>• Especialização no mercado local (Lisboa ou zona envolvente).</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section id="agendamento" className="relative py-32 px-3 lg:px-4">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/1740593347.72408-MYKGFPFZXRAIENXAGBET/imgg-gi3-jidl9f3u.png"
            alt="Casa moderna"
            fill
            className="object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 uppercase text-white tracking-wider" style={{ fontFamily: 'var(--font-montserrat)' }}>
            FAÇA O SEU AGENDAMENTO AINDA HOJE
          </h2>
          <p className="text-base lg:text-lg mb-10 text-white leading-relaxed max-w-3xl mx-auto">
            Faça o seu agendamento com os nossos profissionais do setor e descubra hoje mesmo a casa ideal para si.<br />
            Desfrute de um serviço personalizado, adaptado às suas necessidades e preferências únicas.
          </p>
          <a href="#contactos" className="inline-block bg-[#776A3B] text-white px-10 py-3.5 text-sm font-semibold hover:bg-[#8d7d47] transition-colors uppercase tracking-widest rounded-full shadow-lg hover:shadow-xl">
            AGENDAR
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 px-3 lg:px-4 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 uppercase tracking-wide" style={{ fontFamily: 'var(--font-montserrat)' }}>
                SOBRE NÓS
              </h2>
              <div className="space-y-6 text-gray-700 text-base lg:text-lg leading-relaxed">
                <p>
                  Com um compromisso firme em prestar um serviço de excelência, orgulhamo-nos do nosso conhecimento profundo do mercado e da dedicação total à satisfação dos nossos clientes.
                </p>
                <p>
                  A nossa equipa de profissionais experientes empenha-se em garantir uma experiência tranquila e gratificante para cada cliente.
                </p>
              </div>
              <a href="#contactos" className="inline-block mt-8 bg-[#776A3B] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#6a5f35] transition-colors shadow-md hover:shadow-lg">
                Saber mais →
              </a>
            </div>
            <div className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/1740593347.715603-KAVKVMZTQFTKDGLHIAJX/imgg-gi3-fzpw_x58.png"
                alt="Equipa Elsa Ferreira Imobiliária"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contactos" className="bg-[#EBE6DD]">
        {/* Banner Image */}
        <div className="relative h-64 lg:h-96 w-full">
          <Image
            src="https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/1740593347.742767-PCUKFUGJLBQGDPCXNCTL/imgg-gi3-suvaf1kd.png"
            alt="Contactos Banner"
            fill
            className="object-cover"
          />
        </div>

        {/* Contact Form */}
        <div className="py-20 px-3 lg:px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left Column - Title and Description */}
              <div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 uppercase tracking-wide" style={{ fontFamily: 'var(--font-montserrat)' }}>
                  CONTACTOS
                </h2>
                <p className="text-base lg:text-lg text-gray-700 leading-relaxed">
                  Tem alguma dúvida ou sugestão? Preencha o formulário e nós entraremos em contacto tão brevemente quanto possível. Contamos consigo
                </p>
              </div>

              {/* Right Column - Form */}
              <div>
                <form className="space-y-6">
                  <div className="text-sm text-gray-600 mb-4">
                    Formulário de contacto <span className="text-gray-500">(obrigatório)</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-6">Preencha, cuidadosamente, os seus dados</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#776A3B] transition-all placeholder:text-gray-500 rounded-xl"
                        required
                      />
                    </div>
            <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Apelido
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#776A3B] transition-all placeholder:text-gray-500 rounded-xl"
                        required
                      />
              </div>
            </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email <span className="text-gray-500">(obrigatório)</span>
                    </label>
                    <input
                      type="email"
                      placeholder="Correio electrónico"
                      className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#776A3B] transition-all placeholder:text-gray-500 rounded-xl"
                      required
                    />
                  </div>

            <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mensagem <span className="text-gray-500">(obrigatório)</span>
                    </label>
                    <textarea
                      rows={6}
                      placeholder="Diga-nos o que podemos fazer por si"
                      className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#776A3B] transition-all resize-none placeholder:text-gray-500 rounded-xl"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="bg-[#776A3B] text-white px-10 py-3 text-sm font-semibold hover:bg-[#6a5f35] transition-colors uppercase tracking-widest rounded-full shadow-md hover:shadow-lg"
                  >
                    SUBMETER
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2C2C] text-white">
        {/* Main Footer */}
        <div className="max-w-[1600px] mx-auto px-3 lg:px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Column 1 - Logo and Description */}
            <div>
              <Image
                src="/logo.webp"
                alt="Elsa Ferreira Imobiliária"
                width={180}
                height={54}
                className="h-10 w-auto mb-6"
              />
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                A sua parceira de confiança no mercado imobiliário. Encontre a casa dos seus sonhos com o nosso apoio especializado.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-[#776A3B] flex items-center justify-center hover:bg-[#8d7d47] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-[#776A3B] flex items-center justify-center hover:bg-[#8d7d47] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-[#776A3B] flex items-center justify-center hover:bg-[#8d7d47] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2 - Links Rápidos */}
            <div>
              <h4 className="text-lg font-bold mb-6 uppercase tracking-wide">Links Rápidos</h4>
              <ul className="space-y-3">
                <li><a href="#inicio" className="text-gray-400 hover:text-white transition-colors">Início</a></li>
                <li><a href="#casas" className="text-gray-400 hover:text-white transition-colors">Propriedades</a></li>
                <li><Link href="/imoveis" className="text-gray-400 hover:text-white transition-colors">Ver Todos Imóveis</Link></li>
                <li><a href="#servicos" className="text-gray-400 hover:text-white transition-colors">Serviços</a></li>
                <li><a href="#sobre" className="text-gray-400 hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#contactos" className="text-gray-400 hover:text-white transition-colors">Contactos</a></li>
              </ul>
            </div>

            {/* Column 3 - Serviços */}
            <div>
              <h4 className="text-lg font-bold mb-6 uppercase tracking-wide">Serviços</h4>
              <ul className="space-y-3">
                <li><a href="#servicos-detalhados" className="text-gray-400 hover:text-white transition-colors">Compra e Venda</a></li>
                <li><a href="#servicos-detalhados" className="text-gray-400 hover:text-white transition-colors">Gestão de Documentação</a></li>
                <li><a href="#servicos-detalhados" className="text-gray-400 hover:text-white transition-colors">Crédito Habitação</a></li>
                <li><a href="#servicos-detalhados" className="text-gray-400 hover:text-white transition-colors">Acompanhamento Personalizado</a></li>
                <li><a href="#contactos" className="text-gray-400 hover:text-white transition-colors">Agendar Consulta</a></li>
              </ul>
            </div>

            {/* Column 4 - Newsletter */}
            <div>
              <h4 className="text-lg font-bold mb-6 uppercase tracking-wide">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">Receba as últimas novidades e ofertas exclusivas.</p>
              <form className="space-y-3">
                <input
                  type="email"
                  placeholder="Seu email"
                  className="w-full px-4 py-3 bg-[#3C3C3C] text-white border border-gray-600 focus:outline-none focus:border-[#776A3B] transition-colors rounded-xl"
                />
                <button
                  type="submit"
                  className="w-full bg-[#776A3B] text-white px-6 py-3 font-semibold hover:bg-[#8d7d47] transition-colors uppercase tracking-wide rounded-full shadow-md hover:shadow-lg"
                >
                  Subscrever
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700">
          <div className="max-w-[1600px] mx-auto px-3 lg:px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-sm">
                © 2025 Elsa Ferreira Imobiliária. Todos os direitos reservados.
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="/privacidade" className="text-gray-400 hover:text-white transition-colors">Política de Privacidade</a>
                <a href="/termos" className="text-gray-400 hover:text-white transition-colors">Termos de Uso</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
