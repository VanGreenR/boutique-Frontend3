import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  ChatBubbleLeftRightIcon,
  TicketIcon,
  PhoneIcon,
  EnvelopeIcon,
  DocumentTextIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  StarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';
import { Button } from '../../components/common/Button';

export const Support: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const supportStats = [
    {
      name: 'Tickets ouverts',
      value: '23',
      icon: TicketIcon,
      color: 'bg-blue-500',
      change: '+5 aujourd\'hui'
    },
    {
      name: 'En cours de traitement',
      value: '12',
      icon: ClockIcon,
      color: 'bg-yellow-500',
      change: 'Temps moyen: 2h'
    },
    {
      name: 'Résolus aujourd\'hui',
      value: '18',
      icon: CheckCircleIcon,
      color: 'bg-emerald-500',
      change: '+3 vs hier'
    },
    {
      name: 'Satisfaction client',
      value: '4.8/5',
      icon: StarIcon,
      color: 'bg-purple-500',
      change: '+0.2 ce mois'
    }
  ];

  const recentTickets = [
    {
      id: '#T-2024-001',
      subject: 'Problème de paiement Mobile Money',
      user: 'Jean Rakoto',
      priority: 'Haute',
      status: 'Ouvert',
      time: '5 min',
      category: 'Paiement'
    },
    {
      id: '#T-2024-002',
      subject: 'Boutique non validée depuis 3 jours',
      user: 'Marie Andry',
      priority: 'Moyenne',
      status: 'En cours',
      time: '1h',
      category: 'Validation'
    },
    {
      id: '#T-2024-003',
      subject: 'Erreur lors de l\'upload de produits',
      user: 'Paul Rabe',
      priority: 'Basse',
      status: 'Résolu',
      time: '3h',
      category: 'Technique'
    },
    {
      id: '#T-2024-004',
      subject: 'Question sur les frais de commission',
      user: 'Sophie Hery',
      priority: 'Moyenne',
      status: 'Ouvert',
      time: '5h',
      category: 'Général'
    }
  ];

  const faqCategories = [
    {
      name: 'Paiement & Facturation',
      count: 15,
      icon: '💳',
      popular: true
    },
    {
      name: 'Gestion de boutique',
      count: 23,
      icon: '🏪',
      popular: true
    },
    {
      name: 'Livraison',
      count: 12,
      icon: '🚚',
      popular: false
    },
    {
      name: 'Sécurité & Compte',
      count: 18,
      icon: '🔒',
      popular: true
    },
    {
      name: 'Support technique',
      count: 9,
      icon: '⚙️',
      popular: false
    },
    {
      name: 'Politique & Règles',
      count: 7,
      icon: '📋',
      popular: false
    }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {supportStats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.name}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.change}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tickets récents */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Tickets récents
            </h2>
            <Button variant="outline" size="sm">
              Voir tous les tickets
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Ticket
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Priorité
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Temps
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {recentTickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {ticket.id}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {ticket.subject}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                    {ticket.user}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      ticket.priority === 'Haute' 
                        ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        : ticket.priority === 'Moyenne'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      ticket.status === 'Ouvert'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        : ticket.status === 'En cours'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {ticket.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderFAQ = () => (
    <div className="space-y-6">
      {/* Centre d'aide */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Centre d'aide
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Trouvez rapidement des réponses à vos questions
          </p>
        </div>

        {/* Barre de recherche */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher dans la FAQ..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        {/* Catégories FAQ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {faqCategories.map((category) => (
            <div
              key={category.name}
              className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{category.icon}</span>
                {category.popular && (
                  <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs px-2 py-1 rounded-full">
                    Populaire
                  </span>
                )}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {category.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {category.count} articles
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderLiveChat = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="text-center mb-8">
          <ChatBubbleLeftRightIcon className="h-16 w-16 text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Chat en ligne
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Support instantané avec nos agents
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Fonctionnalités du chat
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-600 dark:text-gray-400">
                <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3" />
                Support 24h/24 et 7j/7
              </li>
              <li className="flex items-center text-gray-600 dark:text-gray-400">
                <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3" />
                Réponse moyenne en moins de 2 minutes
              </li>
              <li className="flex items-center text-gray-600 dark:text-gray-400">
                <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3" />
                Partage de fichiers et captures d'écran
              </li>
              <li className="flex items-center text-gray-600 dark:text-gray-400">
                <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3" />
                Chatbot intelligent pour réponses automatiques
              </li>
            </ul>
          </div>

          <div className="text-center">
            <Button variant="primary" size="lg" className="mb-4">
              Démarrer une conversation
            </Button>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Agents disponibles: 3/5 en ligne
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContacts = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Nous contacter
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Email */}
          <div className="text-center p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
            <EnvelopeIcon className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Email
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Réponse sous 24h
            </p>
            <a
              href="mailto:support@plateforme.mg"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              support@plateforme.mg
            </a>
          </div>

          {/* Téléphone */}
          <div className="text-center p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
            <PhoneIcon className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Téléphone
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Lun-Ven 8h-18h
            </p>
            <a
              href="tel:+261123456789"
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              +261 12 345 67 89
            </a>
          </div>

          {/* WhatsApp */}
          <div className="text-center p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
            <ChatBubbleLeftRightIcon className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              WhatsApp
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Support instantané
            </p>
            <a
              href="https://wa.me/261123456789"
              className="text-green-600 dark:text-green-400 hover:underline"
            >
              +261 12 345 67 89
            </a>
          </div>
        </div>

        {/* Formulaire de contact */}
        <div className="mt-8 max-w-2xl mx-auto">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Formulaire de contact
          </h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nom
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sujet
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                <option>Question générale</option>
                <option>Problème technique</option>
                <option>Problème de paiement</option>
                <option>Bug signalé</option>
                <option>Autre</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <Button variant="primary" size="lg" className="w-full">
              Envoyer le message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'overview', name: 'Vue d\'ensemble', icon: ChartBarIcon },
    { id: 'faq', name: 'FAQ', icon: DocumentTextIcon },
    { id: 'chat', name: 'Chat en ligne', icon: ChatBubbleLeftRightIcon },
    { id: 'contact', name: 'Contact', icon: EnvelopeIcon }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Support Plateforme
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Système de support complet et réactif
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              <tab.icon className="h-5 w-5 mr-2" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'faq' && renderFAQ()}
      {activeTab === 'chat' && renderLiveChat()}
      {activeTab === 'contact' && renderContacts()}
    </div>
  );
};