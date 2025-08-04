import React from 'react';
import {
  BuildingStorefrontIcon,
  ClockIcon,
  XCircleIcon,
  UserGroupIcon,
  MegaphoneIcon,
  ExclamationTriangleIcon,
  BellIcon,
  ChartBarIcon,
  EyeIcon,
  UsersIcon,
  CogIcon,
  ShieldCheckIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

export const Dashboard: React.FC = () => {
  const stats = [
    {
      name: 'Boutiques enregistrées',
      value: '247',
      icon: BuildingStorefrontIcon,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'increase'
    },
    {
      name: 'En attente de validation',
      value: '18',
      icon: ClockIcon,
      color: 'bg-yellow-500',
      change: '+3',
      changeType: 'increase'
    },
    {
      name: 'Boutiques désactivées',
      value: '5',
      icon: XCircleIcon,
      color: 'bg-red-500',
      change: '-2',
      changeType: 'decrease'
    },
    {
      name: 'Utilisateurs assistants',
      value: '89',
      icon: UserGroupIcon,
      color: 'bg-emerald-500',
      change: '+7%',
      changeType: 'increase'
    },
    {
      name: 'Publicités actives',
      value: '34',
      icon: MegaphoneIcon,
      color: 'bg-purple-500',
      change: '+5',
      changeType: 'increase'
    },
    {
      name: 'Signalements en attente',
      value: '12',
      icon: ExclamationTriangleIcon,
      color: 'bg-orange-500',
      change: '+4',
      changeType: 'increase'
    }
  ];

  const notifications = [
    {
      id: 1,
      type: 'validation',
      title: 'Nouvelle boutique à valider',
      message: 'Fashion Style Madagascar demande une validation',
      time: '5 min',
      urgent: true
    },
    {
      id: 2,
      type: 'report',
      title: 'Signalement de contenu',
      message: 'Produit signalé comme inapproprié',
      time: '15 min',
      urgent: true
    },
    {
      id: 3,
      type: 'system',
      title: 'Mise à jour système',
      message: 'Paramètres de sécurité à vérifier',
      time: '1h',
      urgent: false
    },
    {
      id: 4,
      type: 'ad',
      title: 'Publicité expirée',
      message: 'Campagne "Électronique 2024" a expiré',
      time: '2h',
      urgent: false
    }
  ];

  const quickActions = [
    {
      name: 'Gestion boutiques',
      icon: BuildingStorefrontIcon,
      href: '/admin-plateforme/gestion-boutiques',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      name: 'Gestion utilisateurs',
      icon: UsersIcon,
      href: '/admin-plateforme/gestion-utilisateurs',
      color: 'bg-emerald-500 hover:bg-emerald-600'
    },
    {
      name: 'Publicités globales',
      icon: MegaphoneIcon,
      href: '/admin-plateforme/publicites',
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      name: 'Paramètres système',
      icon: CogIcon,
      href: '/admin-plateforme/parametres/general',
      color: 'bg-gray-500 hover:bg-gray-600'
    },
    {
      name: 'Modération',
      icon: ShieldCheckIcon,
      href: '/admin-plateforme/moderation',
      color: 'bg-orange-500 hover:bg-orange-600'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'Boutique validée',
      details: 'Tech Plus Madagascar',
      user: 'Admin Système',
      time: '10 min'
    },
    {
      id: 2,
      action: 'Contenu modéré',
      details: 'Produit "Smartphone XYZ" approuvé',
      user: 'Modérateur',
      time: '25 min'
    },
    {
      id: 3,
      action: 'Boutique désactivée',
      details: 'Violation des conditions',
      user: 'Admin Sécurité',
      time: '1h'
    },
    {
      id: 4,
      action: 'Paramètres mis à jour',
      details: 'Configuration de sécurité',
      user: 'Admin Système',
      time: '2h'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Tableau de bord
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Vue d'ensemble de la plateforme
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Dernière mise à jour: il y a 2 min
          </span>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Statistiques clés */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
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
                <p className={`text-sm ${
                  stat.changeType === 'increase' 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {stat.change} ce mois
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notifications prioritaires */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Notifications prioritaires
              </h2>
              <BellIcon className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 rounded-lg border-l-4 ${
                    notification.urgent
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                      : 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                        {notification.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {notification.message}
                      </p>
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {notification.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Accès rapide */}
        <div>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              Accès rapide
            </h2>
            <div className="space-y-3">
              {quickActions.map((action) => (
                <a
                  key={action.name}
                  href={action.href}
                  className={`flex items-center p-3 rounded-lg text-white transition-colors ${action.color}`}
                >
                  <action.icon className="h-5 w-5 mr-3" />
                  <span className="text-sm font-medium">{action.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graphique d'évolution */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Évolution des boutiques (30 jours)
            </h2>
            <ChartBarIcon className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
            <div className="text-center">
              <ChartBarIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Graphique d'évolution</p>
              <p className="text-sm">(Fonctionnalité à développer)</p>
            </div>
          </div>
        </div>

        {/* Journal d'activité */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Journal d'activité
            </h2>
            <DocumentTextIcon className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.action}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {activity.details}
                  </p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Par {activity.user}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {activity.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Messagerie & Support */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Messagerie & Support
          </h2>
          <ChatBubbleLeftRightIcon className="h-5 w-5 text-gray-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">23</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Tickets ouverts</div>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">156</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Tickets résolus</div>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">4.8</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Satisfaction moyenne</div>
          </div>
        </div>
      </div>
    </div>
  );
};