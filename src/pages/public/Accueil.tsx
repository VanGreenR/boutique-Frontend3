import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { Button } from '../../components/common/Button';
import { Chatbot } from '../../components/chatbot/Chatbot';
import { formatMGA } from '../../utils/formatMoney';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  StarIcon,
  ShieldCheckIcon,
  HeartIcon,
  ShoppingCartIcon,
  EyeIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  UserPlusIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';

const heroSlides = [
  {
    id: 1,
    title: 'Découvrez les meilleures boutiques de Madagascar',
    subtitle: 'Des produits authentiques, des prix compétitifs',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800&fit=crop',
    cta: 'Explorer maintenant'
  },
  {
    id: 2,
    title: 'Devenez partenaire de notre plateforme',
    subtitle: 'Développez votre business avec Boutique 3.0',
    image: 'https://images.pexels.com/photos/3822455/pexels-photo-3822455.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800&fit=crop',
    cta: 'Commencer maintenant'
  },
  {
    id: 3,
    title: 'Paiement sécurisé et livraison rapide',
    subtitle: 'Mobile Money ou paiement à la livraison',
    image: 'https://images.pexels.com/photos/4386476/pexels-photo-4386476.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800&fit=crop',
    cta: 'En savoir plus'
  }
];

export const Accueil: React.FC = () => {
  const { boutiques, produits, isLoading } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  // Carrousel automatique
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      i < Math.floor(rating) ? (
        <StarSolidIcon key={i} className="h-4 w-4 text-yellow-400" />
      ) : (
        <StarIcon key={i} className="h-4 w-4 text-gray-300" />
      )
    ));
  };

  const handleViewProduct = (productId: string) => {
    navigate(`/produit/${productId}`);
  };

  const handleViewBoutique = (boutiqueId: string) => {
    navigate(`/boutique/${boutiqueId}`);
  };

  const handleFollowBoutique = (boutiqueId: string) => {
    // Logique pour suivre une boutique sans inscription
    alert(`Vous suivez maintenant cette boutique ! Vous recevrez des notifications sur ses nouveautés.`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section avec Carrousel */}
      <section className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
              index === currentSlide ? 'translate-x-0' : 
              index < currentSlide ? '-translate-x-full' : 'translate-x-full'
            }`}
          >
            <div
              className="h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-50" />
              <div className="relative h-full flex items-center justify-center">
                <div className="text-center text-white max-w-4xl mx-auto px-4">
                  <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8 animate-fade-in-delay">
                    {slide.subtitle}
                  </p>
                  <Button
                    variant="primary"
                    size="lg"
                    className="animate-fade-in-delay-2"
                  >
                    {slide.cta}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Contrôles du carrousel */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
        >
          <ChevronLeftIcon className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
        >
          <ChevronRightIcon className="h-6 w-6" />
        </button>

        {/* Indicateurs */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Boutiques en vedette */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Boutiques en vedette
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Découvrez nos boutiques partenaires de confiance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {boutiques.slice(0, 4).map((boutique) => (
              <div
                key={boutique.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow group"
              >
                <div className="relative">
                  <img
                    src={boutique.image}
                    alt={boutique.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {boutique.isVerified && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full">
                      <ShieldCheckIcon className="h-4 w-4" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {boutique.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                    {boutique.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      {renderStars(boutique.rating)}
                      <span className="text-sm text-gray-600 dark:text-gray-300 ml-1">
                        {boutique.rating}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {boutique.productsCount} produits
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full mt-3"
                    onClick={() => handleViewBoutique(boutique.id)}
                  >
                    Visiter la boutique
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-2 text-blue-600 hover:text-blue-700"
                    onClick={() => handleFollowBoutique(boutique.id)}
                  >
                    <UserPlusIcon className="h-4 w-4 mr-1" />
                    Suivre cette boutique
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/produits">
              <Button variant="primary" size="lg">
                Voir toutes les boutiques
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Produits populaires */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Produits populaires
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Les coups de cœur de nos clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {produits.map((produit) => (
              <div
                key={produit.id}
                className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow group"
              >
                <div className="relative">
                  <img
                    src={produit.image}
                    alt={produit.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {produit.isNew && (
                    <span className="absolute top-2 left-2 bg-emerald-500 text-white px-2 py-1 text-xs font-semibold rounded">
                      Nouveau
                    </span>
                  )}
                  {produit.isPopular && (
                    <span className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 text-xs font-semibold rounded">
                      Populaire
                    </span>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex space-x-2">
                      <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
                        <EyeIcon className="h-5 w-5" />
                      </button>
                      <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
                        <HeartIcon className="h-5 w-5" />
                      </button>
                      <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
                        <ShoppingCartIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {produit.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                    {produit.description}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-1">
                      {renderStars(produit.rating)}
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        ({produit.reviewsCount})
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {formatMGA(produit.price)}
                    </span>
                    <Button 
                      variant="primary" 
                      size="sm"
                      onClick={() => handleViewProduct(produit.id)}
                    >
                      Voir détails
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    Par {produit.boutique.name}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/produits">
              <Button variant="primary" size="lg">
                Voir tous les produits
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section Services */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Pourquoi choisir Boutique 3.0 ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheckIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Paiement sécurisé
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Mobile Money ou paiement à la livraison, choisissez ce qui vous convient
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <StarIcon className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Produits de qualité
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Boutiques vérifiées et produits authentiques de Madagascar
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <HeartIcon className="h-8 w-8 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Support client
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Une équipe dédiée pour vous accompagner dans vos achats
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-emerald-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prêt à rejoindre notre communauté ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Que vous soyez client ou vendeur, Boutique 3.0 vous accompagne
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              <Link to="/inscription">
                Créer un compte client
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-blue-600"
            >
              <Link to="/partenariat">
                Devenir partenaire
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
};