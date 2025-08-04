import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  TruckIcon,
  MapPinIcon,
  ClockIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  PrinterIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  BuildingStorefrontIcon,
  PhoneIcon,
  EnvelopeIcon,
  CalendarIcon,
  TagIcon,
  GlobeAltIcon,
  ScaleIcon,
  CubeIcon,
  BanknotesIcon,
  DocumentArrowDownIcon,
  LinkIcon,
  ChartBarIcon,
  CogIcon
} from '@heroicons/react/24/outline';
import { Button } from '../../../components/common/Button';
import { formatMGA } from '../../../utils/formatMoney';

interface ZoneLivraison {
  id: string;
  nom: string;
  description: string;
  actif: boolean;
  coutFixe: number;
  coutVariable?: {
    parPoids: number;
    parVolume: number;
    parArticle: number;
  };
  delaiEstime: string;
  methodesDisponibles: string[];
  gratuiteSiMontant?: number;
}

interface MethodeLivraison {
  id: string;
  nom: string;
  description: string;
  actif: boolean;
  type: 'standard' | 'express' | 'gratuite' | 'retrait' | 'externe';
  delaiMin: number;
  delaiMax: number;
  coutBase: number;
  prestataire?: string;
  apiIntegration?: boolean;
}

interface Livraison {
  id: string;
  numeroCommande: string;
  client: {
    nom: string;
    prenom: string;
    telephone: string;
    email: string;
    adresse: string;
    ville: string;
    codePostal: string;
    consignes?: string;
  };
  produits: {
    nom: string;
    quantite: number;
    poids: number;
  }[];
  methode: string;
  zone: string;
  statut: 'en-preparation' | 'expedie' | 'en-transit' | 'livre' | 'echec' | 'retourne';
  numeroSuivi?: string;
  transporteur?: string;
  dateExpedition?: string;
  dateLivraisonPrevue?: string;
  dateLivraisonReelle?: string;
  coutLivraison: number;
  poidsTotal: number;
  volumeTotal: number;
}

const mockZones: ZoneLivraison[] = [
  {
    id: 'ZONE001',
    nom: 'Antananarivo Centre',
    description: 'Centre-ville et périphérie proche',
    actif: true,
    coutFixe: 5000,
    delaiEstime: '1-2 jours',
    methodesDisponibles: ['standard', 'express', 'retrait'],
    gratuiteSiMontant: 100000
  },
  {
    id: 'ZONE002',
    nom: 'Antananarivo Périphérie',
    description: 'Banlieues et zones éloignées',
    actif: true,
    coutFixe: 8000,
    coutVariable: {
      parPoids: 1000,
      parVolume: 500,
      parArticle: 2000
    },
    delaiEstime: '2-3 jours',
    methodesDisponibles: ['standard', 'retrait']
  },
  {
    id: 'ZONE003',
    nom: 'Autres villes Madagascar',
    description: 'Fianarantsoa, Toamasina, Mahajanga, etc.',
    actif: true,
    coutFixe: 15000,
    coutVariable: {
      parPoids: 2000,
      parVolume: 1000,
      parArticle: 3000
    },
    delaiEstime: '5-7 jours',
    methodesDisponibles: ['standard', 'externe']
  }
];

const mockMethodes: MethodeLivraison[] = [
  {
    id: 'METH001',
    nom: 'Livraison Standard',
    description: 'Livraison normale avec délai standard',
    actif: true,
    type: 'standard',
    delaiMin: 2,
    delaiMax: 5,
    coutBase: 5000
  },
  {
    id: 'METH002',
    nom: 'Livraison Express',
    description: 'Livraison rapide sous 24h',
    actif: true,
    type: 'express',
    delaiMin: 1,
    delaiMax: 1,
    coutBase: 15000
  },
  {
    id: 'METH003',
    nom: 'Retrait en Boutique',
    description: 'Retrait gratuit en magasin',
    actif: true,
    type: 'retrait',
    delaiMin: 0,
    delaiMax: 1,
    coutBase: 0
  },
  {
    id: 'METH004',
    nom: 'ColisPoste',
    description: 'Livraison via ColisPoste Madagascar',
    actif: true,
    type: 'externe',
    delaiMin: 3,
    delaiMax: 7,
    coutBase: 12000,
    prestataire: 'ColisPoste',
    apiIntegration: false
  }
];

const mockLivraisons: Livraison[] = [
  {
    id: 'LIV001',
    numeroCommande: 'CMD-2024-001',
    client: {
      nom: 'Rakoto',
      prenom: 'Jean',
      telephone: '+261 32 12 345 67',
      email: 'jean.rakoto@email.mg',
      adresse: '123 Rue de la Paix',
      ville: 'Antananarivo',
      codePostal: '101',
      consignes: 'Appeler avant de livrer'
    },
    produits: [
      { nom: 'Smartphone XYZ', quantite: 1, poids: 0.5 },
      { nom: 'Étui protection', quantite: 1, poids: 0.1 }
    ],
    methode: 'Livraison Standard',
    zone: 'Antananarivo Centre',
    statut: 'expedie',
    numeroSuivi: 'TRK123456789',
    transporteur: 'Livraison interne',
    dateExpedition: '2024-12-20',
    dateLivraisonPrevue: '2024-12-22',
    coutLivraison: 5000,
    poidsTotal: 0.6,
    volumeTotal: 0.02
  },
  {
    id: 'LIV002',
    numeroCommande: 'CMD-2024-002',
    client: {
      nom: 'Andry',
      prenom: 'Marie',
      telephone: '+261 33 98 765 43',
      email: 'marie.andry@email.mg',
      adresse: '456 Avenue de l\'Indépendance',
      ville: 'Fianarantsoa',
      codePostal: '301'
    },
    produits: [
      { nom: 'Robe élégante', quantite: 2, poids: 0.8 }
    ],
    methode: 'ColisPoste',
    zone: 'Autres villes Madagascar',
    statut: 'en-transit',
    numeroSuivi: 'CP987654321',
    transporteur: 'ColisPoste',
    dateExpedition: '2024-12-19',
    dateLivraisonPrevue: '2024-12-24',
    coutLivraison: 15000,
    poidsTotal: 0.8,
    volumeTotal: 0.05
  },
  {
    id: 'LIV003',
    numeroCommande: 'CMD-2024-003',
    client: {
      nom: 'Rabe',
      prenom: 'Paul',
      telephone: '+261 34 55 666 77',
      email: 'paul.rabe@email.mg',
      adresse: '789 Boulevard Ratsimilaho',
      ville: 'Toamasina',
      codePostal: '501'
    },
    produits: [
      { nom: 'Café premium', quantite: 5, poids: 2.5 }
    ],
    methode: 'Livraison Standard',
    zone: 'Autres villes Madagascar',
    statut: 'livre',
    numeroSuivi: 'TRK555666777',
    transporteur: 'Partenaire local',
    dateExpedition: '2024-12-18',
    dateLivraisonPrevue: '2024-12-23',
    dateLivraisonReelle: '2024-12-22',
    coutLivraison: 18000,
    poidsTotal: 2.5,
    volumeTotal: 0.15
  }
];

export const Livraison: React.FC = () => {
  const [activeTab, setActiveTab] = useState('livraisons');
  const [livraisons, setLivraisons] = useState<Livraison[]>(mockLivraisons);
  const [zones, setZones] = useState<ZoneLivraison[]>(mockZones);
  const [methodes, setMethodes] = useState<MethodeLivraison[]>(mockMethodes);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('tous');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'view' | 'edit' | 'delete' | 'create' | 'track' | 'print'>('view');

  const filteredLivraisons = livraisons.filter(livraison => {
    const matchesSearch = livraison.numeroCommande.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         `${livraison.client.prenom} ${livraison.client.nom}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         livraison.numeroSuivi?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'tous' || livraison.statut === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (statut: string) => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (statut) {
      case 'en-preparation':
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200`;
      case 'expedie':
        return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200`;
      case 'en-transit':
        return `${baseClasses} bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200`;
      case 'livre':
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
      case 'echec':
        return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200`;
      case 'retourne':
        return `${baseClasses} bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200`;
      default:
        return baseClasses;
    }
  };

  const getStatusIcon = (statut: string) => {
    switch (statut) {
      case 'en-preparation':
        return <ClockIcon className="h-4 w-4" />;
      case 'expedie':
        return <TruckIcon className="h-4 w-4" />;
      case 'en-transit':
        return <ArrowPathIcon className="h-4 w-4" />;
      case 'livre':
        return <CheckCircleIcon className="h-4 w-4" />;
      case 'echec':
        return <XCircleIcon className="h-4 w-4" />;
      case 'retourne':
        return <ArrowPathIcon className="h-4 w-4" />;
      default:
        return <ClockIcon className="h-4 w-4" />;
    }
  };

  const handleAction = (item: any, action: typeof modalType) => {
    setSelectedItem(item);
    setModalType(action);
    setShowModal(true);
  };

  const handleUpdateStatus = (livraisonId: string, newStatus: string, trackingNumber?: string) => {
    setLivraisons(prev => prev.map(l => 
      l.id === livraisonId ? {
        ...l,
        statut: newStatus as any,
        numeroSuivi: trackingNumber || l.numeroSuivi,
        dateLivraisonReelle: newStatus === 'livre' ? new Date().toISOString().split('T')[0] : l.dateLivraisonReelle
      } : l
    ));
  };

  const stats = {
    total: livraisons.length,
    enPreparation: livraisons.filter(l => l.statut === 'en-preparation').length,
    expedie: livraisons.filter(l => l.statut === 'expedie').length,
    enTransit: livraisons.filter(l => l.statut === 'en-transit').length,
    livre: livraisons.filter(l => l.statut === 'livre').length,
    problemes: livraisons.filter(l => l.statut === 'echec' || l.statut === 'retourne').length,
    tauxReussite: Math.round((livraisons.filter(l => l.statut === 'livre').length / livraisons.length) * 100),
    coutMoyen: Math.round(livraisons.reduce((sum, l) => sum + l.coutLivraison, 0) / livraisons.length)
  };

  const renderLivraisons = () => (
    <div className="space-y-6">
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Total
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {stats.total}
              </p>
            </div>
            <TruckIcon className="h-6 w-6 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Préparation
              </p>
              <p className="text-xl font-bold text-yellow-600 dark:text-yellow-400">
                {stats.enPreparation}
              </p>
            </div>
            <ClockIcon className="h-6 w-6 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Expédiées
              </p>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                {stats.expedie}
              </p>
            </div>
            <TruckIcon className="h-6 w-6 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                En transit
              </p>
              <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
                {stats.enTransit}
              </p>
            </div>
            <ArrowPathIcon className="h-6 w-6 text-purple-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Livrées
              </p>
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                {stats.livre}
              </p>
            </div>
            <CheckCircleIcon className="h-6 w-6 text-green-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Problèmes
              </p>
              <p className="text-xl font-bold text-red-600 dark:text-red-400">
                {stats.problemes}
              </p>
            </div>
            <ExclamationTriangleIcon className="h-6 w-6 text-red-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Taux réussite
              </p>
              <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                {stats.tauxReussite}%
              </p>
            </div>
            <CheckCircleIcon className="h-6 w-6 text-emerald-500" />
          </div>
        </div>
      </div>

      {/* Recherche et filtres */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par commande, client ou numéro de suivi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="tous">Tous les statuts</option>
              <option value="en-preparation">En préparation</option>
              <option value="expedie">Expédiée</option>
              <option value="en-transit">En transit</option>
              <option value="livre">Livrée</option>
              <option value="echec">Échec</option>
              <option value="retourne">Retournée</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tableau des livraisons */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Commande
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Méthode
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Suivi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Dates
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredLivraisons.map((livraison) => (
                <tr key={livraison.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {livraison.numeroCommande}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {livraison.produits.length} article(s) • {livraison.poidsTotal}kg
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm text-gray-900 dark:text-white">
                        {livraison.client.prenom} {livraison.client.nom}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {livraison.client.ville}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm text-gray-900 dark:text-white">
                        {livraison.methode}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {formatMGA(livraison.coutLivraison)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getStatusBadge(livraison.statut)}>
                      {getStatusIcon(livraison.statut)}
                      <span className="ml-1">{livraison.statut}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {livraison.numeroSuivi ? (
                      <div>
                        <div className="text-sm font-mono text-blue-600 dark:text-blue-400">
                          {livraison.numeroSuivi}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {livraison.transporteur}
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">Non assigné</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {livraison.dateExpedition && `Exp: ${new Date(livraison.dateExpedition).toLocaleDateString('fr-FR')}`}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {livraison.dateLivraisonPrevue && `Prév: ${new Date(livraison.dateLivraisonPrevue).toLocaleDateString('fr-FR')}`}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAction(livraison, 'view')}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Voir détails"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleAction(livraison, 'track')}
                        className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                        title="Mettre à jour suivi"
                      >
                        <ArrowPathIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleAction(livraison, 'print')}
                        className="text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                        title="Imprimer documents"
                      >
                        <PrinterIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderZones = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Zones de livraison
        </h2>
        <Button variant="primary" size="sm">
          <PlusIcon className="h-4 w-4 mr-2" />
          Nouvelle zone
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {zones.map((zone) => (
          <div key={zone.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {zone.nom}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {zone.description}
                </p>
              </div>
              <div className={`w-3 h-3 rounded-full ${zone.actif ? 'bg-green-500' : 'bg-red-500'}`}></div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Coût fixe:</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatMGA(zone.coutFixe)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Délai:</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {zone.delaiEstime}
                </span>
              </div>
              {zone.gratuiteSiMontant && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Gratuit si:</span>
                  <span className="text-sm font-medium text-green-600 dark:text-green-400">
                     {'>'} {formatMGA(zone.gratuiteSiMontant)}
                  </span>
                </div>
              )}
              <div>
                <span className="text-sm text-gray-600 dark:text-gray-400">Méthodes:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {zone.methodesDisponibles.map(methode => (
                    <span key={methode} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      {methode}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-4">
              <Button variant="outline" size="sm">
                Modifier
              </Button>
              <Button variant={zone.actif ? "danger" : "secondary"} size="sm">
                {zone.actif ? 'Désactiver' : 'Activer'}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMethodes = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Méthodes de livraison
        </h2>
        <Button variant="primary" size="sm">
          <PlusIcon className="h-4 w-4 mr-2" />
          Nouvelle méthode
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Méthode
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Délai
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Coût
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {methodes.map((methode) => (
                <tr key={methode.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {methode.nom}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {methode.description}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      methode.type === 'express' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                      methode.type === 'gratuite' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      methode.type === 'retrait' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                      methode.type === 'externe' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                      'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                    }`}>
                      {methode.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {methode.delaiMin === methode.delaiMax 
                        ? `${methode.delaiMin} jour${methode.delaiMin > 1 ? 's' : ''}`
                        : `${methode.delaiMin}-${methode.delaiMax} jours`
                      }
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {methode.coutBase === 0 ? 'Gratuit' : formatMGA(methode.coutBase)}
                    </div>
                    {methode.prestataire && (
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {methode.prestataire}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      methode.actif 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                      {methode.actif ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAction(methode, 'edit')}
                        className="text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                        title="Modifier"
                      >
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleAction(methode, 'delete')}
                        className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                        title="Supprimer"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderStatistiques = () => (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Statistiques de livraison
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Taux de réussite
              </p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {stats.tauxReussite}%
              </p>
            </div>
            <CheckCircleIcon className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Délai moyen
              </p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                3.2 jours
              </p>
            </div>
            <ClockIcon className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Coût moyen
              </p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {formatMGA(stats.coutMoyen)}
              </p>
            </div>
            <CurrencyDollarIcon className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Retours/Échecs
              </p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                {stats.problemes}
              </p>
            </div>
            <ExclamationTriangleIcon className="h-8 w-8 text-red-500" />
          </div>
        </div>
      </div>

      {/* Graphique des livraisons par zone */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Répartition par zone géographique
        </h3>
        <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
          <div className="text-center">
            <MapPinIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>Graphique de répartition géographique</p>
            <p className="text-sm">(Fonctionnalité à développer)</p>
          </div>
        </div>
      </div>

      {/* Performance par méthode */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Performance par méthode de livraison
        </h3>
        <div className="space-y-4">
          {methodes.map((methode) => (
            <div key={methode.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  {methode.nom}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {methode.description}
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-gray-900 dark:text-white">
                  {Math.floor(Math.random() * 50) + 10} livraisons
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {Math.floor(Math.random() * 30) + 85}% réussite
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderModal = () => {
    if (!showModal || !selectedItem) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            {modalType === 'view' && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Détails de la livraison
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Commande
                      </label>
                      <p className="text-gray-900 dark:text-white">{selectedItem.numeroCommande}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Client
                      </label>
                      <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg space-y-1">
                        <p className="text-sm text-gray-900 dark:text-white">
                          {selectedItem.client.prenom} {selectedItem.client.nom}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {selectedItem.client.telephone}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {selectedItem.client.email}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {selectedItem.client.adresse}, {selectedItem.client.ville} {selectedItem.client.codePostal}
                        </p>
                        {selectedItem.client.consignes && (
                          <p className="text-sm text-blue-600 dark:text-blue-400">
                            Consignes: {selectedItem.client.consignes}
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Produits
                      </label>
                      <div className="space-y-2">
                        {selectedItem.produits.map((produit: any, index: number) => (
                          <div key={index} className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                            <span className="text-sm text-gray-900 dark:text-white">
                              {produit.nom} x{produit.quantite}
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              {produit.poids}kg
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Livraison
                      </label>
                      <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Méthode:</span>
                          <span className="text-sm text-gray-900 dark:text-white">{selectedItem.methode}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Zone:</span>
                          <span className="text-sm text-gray-900 dark:text-white">{selectedItem.zone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Coût:</span>
                          <span className="text-sm text-gray-900 dark:text-white">{formatMGA(selectedItem.coutLivraison)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Poids total:</span>
                          <span className="text-sm text-gray-900 dark:text-white">{selectedItem.poidsTotal}kg</span>
                        </div>
                        {selectedItem.transporteur && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Transporteur:</span>
                            <span className="text-sm text-gray-900 dark:text-white">{selectedItem.transporteur}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Statut et suivi
                      </label>
                      <div className="space-y-2">
                        <span className={getStatusBadge(selectedItem.statut)}>
                          {getStatusIcon(selectedItem.statut)}
                          <span className="ml-1">{selectedItem.statut}</span>
                        </span>
                        {selectedItem.numeroSuivi && (
                          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                            <div className="flex items-center space-x-2">
                              <LinkIcon className="h-4 w-4 text-blue-500" />
                              <span className="text-sm font-mono text-blue-600 dark:text-blue-400">
                                {selectedItem.numeroSuivi}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Dates importantes
                      </label>
                      <div className="space-y-2 text-sm">
                        {selectedItem.dateExpedition && (
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Expédition:</span>
                            <span className="text-gray-900 dark:text-white">
                              {new Date(selectedItem.dateExpedition).toLocaleDateString('fr-FR')}
                            </span>
                          </div>
                        )}
                        {selectedItem.dateLivraisonPrevue && (
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Livraison prévue:</span>
                            <span className="text-gray-900 dark:text-white">
                              {new Date(selectedItem.dateLivraisonPrevue).toLocaleDateString('fr-FR')}
                            </span>
                          </div>
                        )}
                        {selectedItem.dateLivraisonReelle && (
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Livraison réelle:</span>
                            <span className="text-green-600 dark:text-green-400">
                              {new Date(selectedItem.dateLivraisonReelle).toLocaleDateString('fr-FR')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {modalType === 'track' && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Mettre à jour le suivi
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nouveau statut
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                      <option value="en-preparation">En préparation</option>
                      <option value="expedie">Expédiée</option>
                      <option value="en-transit">En transit</option>
                      <option value="livre">Livrée</option>
                      <option value="echec">Échec de livraison</option>
                      <option value="retourne">Retournée</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Numéro de suivi
                    </label>
                    <input
                      type="text"
                      placeholder="TRK123456789"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Transporteur
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                      <option value="">Sélectionner un transporteur</option>
                      <option value="interne">Livraison interne</option>
                      <option value="colisposte">ColisPoste</option>
                      <option value="dhl">DHL</option>
                      <option value="partenaire">Partenaire local</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Le client sera automatiquement notifié de la mise à jour par email.
                    </p>
                  </div>
                </div>
              </>
            )}

            {modalType === 'print' && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Documents de livraison
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button variant="outline" className="flex flex-col items-center p-6">
                    <DocumentTextIcon className="h-8 w-8 text-gray-400 mb-2" />
                    <span className="text-sm">Bon de livraison</span>
                  </Button>
                  <Button variant="outline" className="flex flex-col items-center p-6">
                    <TagIcon className="h-8 w-8 text-gray-400 mb-2" />
                    <span className="text-sm">Étiquette d'expédition</span>
                  </Button>
                  <Button variant="outline" className="flex flex-col items-center p-6">
                    <DocumentArrowDownIcon className="h-8 w-8 text-gray-400 mb-2" />
                    <span className="text-sm">Fiche récapitulative</span>
                  </Button>
                </div>
              </>
            )}

            <div className="flex justify-end space-x-3 mt-6">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                {modalType === 'view' ? 'Fermer' : 'Annuler'}
              </Button>
              {modalType === 'track' && (
                <Button variant="primary">
                  Mettre à jour
                </Button>
              )}
              {modalType === 'print' && (
                <Button variant="primary">
                  Imprimer sélection
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const tabs = [
    { id: 'livraisons', name: 'Livraisons en cours', icon: TruckIcon },
    { id: 'zones', name: 'Zones de livraison', icon: MapPinIcon },
    { id: 'methodes', name: 'Méthodes', icon: CogIcon },
    { id: 'statistiques', name: 'Statistiques', icon: ChartBarIcon }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Gestion des Livraisons
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Configurez et suivez vos livraisons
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
      {activeTab === 'livraisons' && renderLivraisons()}
      {activeTab === 'zones' && renderZones()}
      {activeTab === 'methodes' && renderMethodes()}
      {activeTab === 'statistiques' && renderStatistiques()}

      {renderModal()}
    </div>
  );
};