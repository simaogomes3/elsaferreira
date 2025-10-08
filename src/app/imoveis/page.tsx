'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function ImoveisPage() {
  // Todos os imóveis (expandido para demonstração)
  const allProperties = [
    {
      id: 1,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '380.000',
      description: 'Apresentamos este magnífico apartamento T4, situado no 1.º andar de um prédio novo com elevador, no coração do Montijo. Um imóvel pensado para oferecer o máximo conforto e qualidade de vida para toda a família.',
      type: 'T4',
      location: 'Montijo'
    },
    {
      id: 2,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '425.000',
      description: 'Deslumbrante apartamento T3 totalmente remodelado, localizado numa zona prime de Lisboa. Com acabamentos de luxo e varandas panorâmicas, este imóvel oferece conforto e elegância incomparáveis.',
      type: 'T3',
      location: 'Lisboa'
    },
    {
      id: 3,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '520.000',
      description: 'Moradia T4 moderna com jardim privativo e piscina, situada em condomínio fechado. Espaços amplos, garagem para 2 carros e cozinha totalmente equipada. Perfeita para quem procura tranquilidade e privacidade.',
      type: 'T4',
      location: 'Cascais'
    },
    {
      id: 4,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '295.000',
      description: 'Apartamento T2 renovado com vista rio, localizado numa zona histórica e vibrante. Com muita luz natural, varanda espaçosa e a poucos minutos de todas as comodidades. Ideal para jovens casais ou investimento.',
      type: 'T2',
      location: 'Lisboa'
    },
    {
      id: 5,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '680.000',
      description: 'Penthouse T5 de luxo com terraço privativo de 80m², localizado em zona premium. Vista deslumbrante para a cidade, acabamentos premium e acesso exclusivo a ginásio e spa no condomínio.',
      type: 'T5',
      location: 'Lisboa'
    },
    {
      id: 6,
      image: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      price: '350.000',
      description: 'Moradia T3 em banda com quintal, garagem e excelente exposição solar. Localizada numa zona calma e familiar, próxima de escolas e transportes. Uma excelente oportunidade para quem procura espaço e qualidade.',
      type: 'T3',
      location: 'Almada'
    },
  ];

  const [filter, setFilter] = useState('Todos');

  const filteredProperties = filter === 'Todos' 
    ? allProperties 
    : allProperties.filter(prop => prop.type === filter);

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
      <section className="bg-[#776A3B] py-20 px-3 lg:px-4">
        <div className="max-w-[1600px] mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
            TODOS OS IMÓVEIS
          </h1>
          <p className="text-white text-lg max-w-3xl mx-auto">
            Explore nossa coleção completa de propriedades cuidadosamente selecionadas para você
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-3 lg:px-4 bg-[#EBE6DD]">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {['Todos', 'T2', 'T3', 'T4', 'T5'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-2 text-sm font-semibold uppercase tracking-wide transition-all rounded-full ${
                  filter === type
                    ? 'bg-[#776A3B] text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-20 px-3 lg:px-4">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={`Propriedade ${property.id}`}
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-[#776A3B] text-white px-3 py-1 text-sm font-semibold rounded-full">
                    {property.type}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-3xl font-bold text-[#776A3B] mb-2">
                    {property.price} €
                  </p>
                  <p className="text-gray-600 text-sm mb-4">
                    📍 {property.location}
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed mb-6">
                    {property.description}
                  </p>
                  <Link 
                    href={`/imoveis/${property.id}`}
                    className="block w-full bg-[#776A3B] text-white py-3 px-6 hover:bg-[#6a5f35] transition-colors uppercase text-sm font-medium tracking-wide rounded-full shadow-md hover:shadow-lg text-center"
                  >
                    Ver Detalhes
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredProperties.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">Nenhum imóvel encontrado com este filtro.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#776A3B] py-16 px-3 lg:px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 uppercase">
            NÃO ENCONTROU O QUE PROCURAVA?
          </h2>
          <p className="text-white text-lg mb-8">
            Entre em contacto connosco. Temos acesso a muitos mais imóveis que podem ser perfeitos para si.
          </p>
          <Link
            href="/#contactos"
            className="inline-block bg-white text-[#776A3B] px-10 py-3 font-semibold hover:bg-gray-100 transition-colors uppercase tracking-wide rounded-full shadow-lg hover:shadow-xl"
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

