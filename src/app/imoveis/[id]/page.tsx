'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';

// Dados dos imóveis (com galeria de imagens)
const allProperties = [
  {
    id: 1,
    mainImage: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    gallery: [
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    ],
    price: '380.000',
    description: 'Apresentamos este magnífico apartamento T4, situado no 1.º andar de um prédio novo com elevador, no coração do Montijo. Um imóvel pensado para oferecer o máximo conforto e qualidade de vida para toda a família.',
    fullDescription: 'Apresentamos este magnífico apartamento T4, situado no 1.º andar de um prédio novo com elevador, no coração do Montijo. Um imóvel pensado para oferecer o máximo conforto e qualidade de vida para toda a família.\n\nCaracterísticas principais:\n• 4 quartos espaçosos com roupeiros embutidos\n• 2 casas de banho modernas e funcionais\n• Sala ampla com muita luz natural\n• Cozinha totalmente equipada com eletrodomésticos de qualidade\n• Varanda com vista desafogada\n• Elevador e acabamentos de excelência\n• Localização privilegiada com comércio e serviços nas proximidades\n\nEste apartamento é a escolha perfeita para quem procura conforto, modernidade e uma excelente localização.',
    type: 'T4',
    location: 'Montijo',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.369908877861!2d-8.972695924072218!3d38.709315471764775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19399e475fda4b%3A0xe7043cca4973dcdf!2sTv.%20Sacadura%20Cabral%2C%20Montijo!5e0!3m2!1spt-PT!2spt!4v1759916965934!5m2!1spt-PT!2spt'
  },
  {
    id: 2,
    mainImage: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    gallery: [
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    ],
    price: '425.000',
    description: 'Deslumbrante apartamento T3 totalmente remodelado, localizado numa zona prime de Lisboa.',
    fullDescription: 'Deslumbrante apartamento T3 totalmente remodelado, localizado numa zona prime de Lisboa. Com acabamentos de luxo e varandas panorâmicas, este imóvel oferece conforto e elegância incomparáveis.\n\nCaracterísticas:\n• 3 quartos com roupeiros\n• 2 casas de banho remodeladas\n• Sala ampla com varanda\n• Cozinha equipada com eletrodomésticos de topo\n• Localização prime em Lisboa',
    type: 'T3',
    location: 'Lisboa',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.369908877861!2d-8.972695924072218!3d38.709315471764775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19399e475fda4b%3A0xe7043cca4973dcdf!2sTv.%20Sacadura%20Cabral%2C%20Montijo!5e0!3m2!1spt-PT!2spt!4v1759916965934!5m2!1spt-PT!2spt'
  },
  {
    id: 3,
    mainImage: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    gallery: [
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    ],
    price: '520.000',
    description: 'Moradia T4 moderna com jardim privativo e piscina, situada em condomínio fechado.',
    fullDescription: 'Moradia T4 moderna com jardim privativo e piscina, situada em condomínio fechado. Espaços amplos, garagem para 2 carros e cozinha totalmente equipada. Perfeita para quem procura tranquilidade e privacidade.\n\nCaracterísticas:\n• 4 quartos espaçosos\n• 3 casas de banho\n• Jardim privativo com piscina\n• Garagem para 2 carros\n• Condomínio fechado com segurança',
    type: 'T4',
    location: 'Cascais',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.369908877861!2d-8.972695924072218!3d38.709315471764775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19399e475fda4b%3A0xe7043cca4973dcdf!2sTv.%20Sacadura%20Cabral%2C%20Montijo!5e0!3m2!1spt-PT!2spt!4v1759916965934!5m2!1spt-PT!2spt'
  },
  {
    id: 4,
    mainImage: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    gallery: [
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    ],
    price: '295.000',
    description: 'Apartamento T2 renovado com vista rio, localizado numa zona histórica e vibrante.',
    fullDescription: 'Apartamento T2 renovado com vista rio, localizado numa zona histórica e vibrante. Com muita luz natural, varanda espaçosa e a poucos minutos de todas as comodidades. Ideal para jovens casais ou investimento.\n\nCaracterísticas:\n• 2 quartos\n• 1 casa de banho\n• Varanda com vista rio\n• Zona histórica\n• Próximo de transportes e comércio',
    type: 'T2',
    location: 'Lisboa',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.369908877861!2d-8.972695924072218!3d38.709315471764775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19399e475fda4b%3A0xe7043cca4973dcdf!2sTv.%20Sacadura%20Cabral%2C%20Montijo!5e0!3m2!1spt-PT!2spt!4v1759916965934!5m2!1spt-PT!2spt'
  },
  {
    id: 5,
    mainImage: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    gallery: [
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    ],
    price: '680.000',
    description: 'Penthouse T5 de luxo com terraço privativo de 80m², localizado em zona premium.',
    fullDescription: 'Penthouse T5 de luxo com terraço privativo de 80m², localizado em zona premium. Vista deslumbrante para a cidade, acabamentos premium e acesso exclusivo a ginásio e spa no condomínio.\n\nCaracterísticas:\n• 5 quartos suite\n• 4 casas de banho\n• Terraço privativo de 80m²\n• Vista panorâmica\n• Acesso a ginásio e spa\n• Acabamentos de luxo',
    type: 'T5',
    location: 'Lisboa',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.369908877861!2d-8.972695924072218!3d38.709315471764775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19399e475fda4b%3A0xe7043cca4973dcdf!2sTv.%20Sacadura%20Cabral%2C%20Montijo!5e0!3m2!1spt-PT!2spt!4v1759916965934!5m2!1spt-PT!2spt'
  },
  {
    id: 6,
    mainImage: 'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    gallery: [
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
      'https://images.squarespace-cdn.com/content/v1/6866eaded4f39336f6bdc806/0ae66698-e554-48a3-8f05-86c8e6c23743/IMG-20250805-WA0019.jpg?format=1000w',
    ],
    price: '350.000',
    description: 'Moradia T3 em banda com quintal, garagem e excelente exposição solar.',
    fullDescription: 'Moradia T3 em banda com quintal, garagem e excelente exposição solar. Localizada numa zona calma e familiar, próxima de escolas e transportes. Uma excelente oportunidade para quem procura espaço e qualidade.\n\nCaracterísticas:\n• 3 quartos\n• 2 casas de banho\n• Quintal com churrasqueira\n• Garagem\n• Zona familiar e tranquila',
    type: 'T3',
    location: 'Almada',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.369908877861!2d-8.972695924072218!3d38.709315471764775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19399e475fda4b%3A0xe7043cca4973dcdf!2sTv.%20Sacadura%20Cabral%2C%20Montijo!5e0!3m2!1spt-PT!2spt!4v1759916965934!5m2!1spt-PT!2spt'
  },
];

export default function PropertyDetailPage() {
  const params = useParams();
  const propertyId = parseInt(params.id as string);
  const property = allProperties.find(p => p.id === propertyId);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!property) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Imóvel não encontrado</h1>
          <Link href="/imoveis" className="text-[#776A3B] hover:underline">
            ← Voltar aos imóveis
          </Link>
        </div>
      </div>
    );
  }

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
              href="/imoveis"
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm font-normal"
            >
              ← Voltar aos Imóveis
            </Link>
          </div>
        </nav>
      </header>

      {/* Property Details */}
      <section className="py-12 px-3 lg:px-4">
        <div className="max-w-[1600px] mx-auto">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link href="/" className="text-gray-600 hover:text-[#776A3B]">Início</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/imoveis" className="text-gray-600 hover:text-[#776A3B]">Imóveis</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-[#776A3B] font-semibold">{property.type} em {property.location}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Images */}
            <div>
              {/* Main Image */}
              <div className="mb-6 rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative h-[500px]">
                  <Image
                    src={property.gallery[selectedImage]}
                    alt={`Imóvel ${property.id} - Imagem ${selectedImage + 1}`}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute top-6 left-6 bg-[#776A3B] text-white px-4 py-2 text-lg font-bold rounded-full">
                    {property.type}
                  </div>
                </div>
              </div>

              {/* Gallery Thumbnails */}
              <div className="grid grid-cols-4 gap-4">
                {property.gallery.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-24 rounded-xl overflow-hidden transition-all ${
                      selectedImage === index 
                        ? 'ring-4 ring-[#776A3B] shadow-lg' 
                        : 'hover:ring-2 hover:ring-gray-300'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Miniatura ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column - Details */}
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
                {property.type} - {property.location}
              </h1>
              
              <div className="flex items-center gap-3 mb-8">
                <p className="text-5xl font-bold text-[#776A3B]">
                  {property.price} €
                </p>
              </div>

              <div className="mb-8">
                <p className="text-gray-600 text-sm mb-2 flex items-center gap-2">
                  📍 <span className="font-semibold">{property.location}</span>
                </p>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase">Descrição</h2>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {property.fullDescription}
                </div>
              </div>

              {/* Contact CTA */}
              <div className="bg-[#EBE6DD] rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase">
                  Interessado neste imóvel?
                </h3>
                <p className="text-gray-700 mb-6">
                  Entre em contacto connosco para agendar uma visita ou obter mais informações.
                </p>
                <Link
                  href="/#contactos"
                  className="inline-block w-full bg-[#776A3B] text-white text-center py-4 px-8 font-semibold hover:bg-[#6a5f35] transition-colors uppercase tracking-wide rounded-full shadow-lg hover:shadow-xl"
                >
                  Contactar-nos
                </Link>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 uppercase" style={{ fontFamily: 'var(--font-montserrat)' }}>
              Localização
            </h2>
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <iframe 
                src={property.mapEmbed}
                width="100%" 
                height="450" 
                style={{ border: 0 }} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2C2C] text-white py-12 px-3 lg:px-4 mt-20">
        <div className="max-w-[1600px] mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Elsa Ferreira Imobiliária. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

