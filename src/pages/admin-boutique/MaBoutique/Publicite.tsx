import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  DocumentDuplicateIcon,
  PlayIcon,
  PauseIcon,
  MegaphoneIcon,
  CalendarIcon,
  ChartBarIcon,
  PhotoIcon,
  LinkIcon,
  CurrencyDollarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  DocumentTextIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  BanknotesIcon,
  EyeSlashIcon,
  ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline';
import { Button } from '../../../components/common/Button';
import { formatMGA } from '../../../utils/formatMoney';

interface CampagnePublicitaire {
  id: string;
  nom: string;
  type: 'banniere-accueil' | 'mise-en-avant-produit' | 'story-popup' | 'banniere-categorie' | 'banniere-recherche';
  statut: 'brouillon' | 'en-attente-validation' | 'validee' | 'refusee' | 'active' | 'terminee' | 'annulee';
  dateCreation: string;
  dateDebut: string;
  dateFin: string;
  budget: number;
  objectif: 'clics' | 'vues' | 'notoriete' | 'conversions';
  cible: {
    page: string;
    emplacement: string;
    audience?: string;
  };
  contenu: {
    image: string;
    titre: string;
    description: string;
    lienRedirection: string;
    texteBouton?: string;
  };
  performance: {
    vues: number;
    clics: number;
    conversions: number;
    ctr: number;
    cout: number;
  };
  motifRefus?: string;
  validePar?: string;
  dateValidation?: string;
}

const mockCampagnes: CampagnePublicitaire[] = [
  {
    id: 'PUB001',
    nom: 'Promotion Smartphones Noël 2024',
    type: 'banniere-accueil',
    statut: 'active',
    dateCreation: '2024-12-15',
    dateDebut: '2024-12-20',
    dateFin: '2024-12-31',
    budget: 150000,
    objectif: 'conversions',
    cible: {
      page: 'Accueil',
      emplacement: 'Bannière principale',
      audience: 'Tous visiteurs'
    },
    contenu: {
      image: 'banniere-smartphones.jpg',
      titre: 'Smartphones en promotion !',
      description: 'Jusqu\'à -30% sur tous nos smartphones',
      lienRedirection: '/boutique/tech-plus/smartphones',
      texteBouton: 'Voir les offres'
    },
    performance: {
      vues: 12500,
      clics: 450,
      conversions: 23,
      ctr: 3.6,
      cout: 125000
    },
    validePar: 'Admin Plateforme',
    dateValidation: '2024-12-18'
  },
  {
    id: 'PUB002',
    nom: 'Mise en avant Café Premium',
    type: 'mise-en-avant-produit',
    statut: 'en-attente-validation',
    dateCreation: '2024-12-19',
    dateDebut: '2024-12-22',
    dateFin: '2024-12-29',
    budget: 75000,
    objectif: 'clics',
    cible: {
      page: 'Catégorie Alimentation',
      emplacement: 'Produit vedette',
      audience: 'Amateurs de café'
    },
    contenu: {
      image: 'cafe-premium.jpg',
      titre: 'Café Premium Madagascar',
      description: 'Découvrez notre café d\'exception',
      lienRedirection: '/produit/cafe-premium-001'
    },
    performance: {
      vues: 0,
      clics: 0,
      conversions: 0,
      ctr: 0,
      cout: 0
    }
  },
  {
    id: 'PUB003',
    nom: 'Collection Mode Été',
    type: 'story-popup',
    statut: 'refusee',
    dateCreation: '2024-12-10',
    dateDebut: '2024-12-15',
    dateFin: '2024-12-25',
    budget: 200000,
    objectif: 'notoriete',
    cible: {
      page: 'Toutes pages',
      emplacement: 'Pop-up d\'entrée',
      audience: 'Mode féminine'
    },
    contenu: {
      image: 'collection-mode.jpg',
      titre: 'Nouvelle Collection Été',
      description: 'Découvrez nos dernières tendances',
      lienRedirection: '/boutique/fashion-style/collection-ete'
    },
    performance: {
      vues: 0,
      clics: 0,
      conversions: 0,
      ctr: 0,
      cout: 0
    },
    motifRefus: 'Image non conforme aux standards de qualité de la plateforme'
  }
];

const reglesPublicitaires = [
  {
    categorie: 'Formats d\'image',
    regles: [
      'Bannière accueil : 1200x400px minimum',
      'Mise en avant produit : 600x400px',
      'Story/Pop-up : 800x600px',
      'Format JPG, PNG ou WebP uniquement',
      'Taille maximale : 2MB par image'
    ]
  },
  {
    categorie: 'Contenu autorisé',
    regles: [
      'Pas de contenu offensant ou discriminatoire',
      'Produits conformes aux lois malgaches',
      'Pas de publicité mensongère',
      'Respect des droits d\'auteur',
      'Texte en français ou malgache'
    ]
  },
  {
    categorie: 'Restrictions',
    regles: [
      'Maximum 3 campagnes actives simultanément',
      'Durée minimale : 3 jours',
      'Durée maximale : 30 jours',
      'Budget minimum : 50.000 MGA',
      'Validation sous 48h ouvrées'
    ]
  }
];

export const Publicite: React.FC = () => {
  const [campagnes, setCampagnes] = useState<CampagnePublicitaire[]>(mockCampagnes);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('tous');
  const [typeFilter, setTypeFilter] = useState<string>('tous');
  const [selectedCampagne, setSelectedCampagne] = useState<CampagnePublicitaire | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'view' | 'create' | 'edit' | 'delete' | 'duplicate' | 'preview'>('view');
  const [showRules, setShowRules] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    type: 'banniere-accueil' as const,
    dateDebut: '',
    dateFin: '',
    budget: 50000,
    objectif: 'clics' as const,
    ciblePage: '',
    cibleEmplacement: '',
    cibleAudience: '',
    titre: '',
    description: '',
    lienRedirection: '',
    texteBouton: '',
    image: null as File | null
  });

  const filteredCampagnes = campagnes.filter(campagne => {
    const matchesSearch = campagne.nom.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'tous' || campagne.statut === statusFilter;
    const matchesType = typeFilter === 'tous' || campagne.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadge = (statut: string) => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (statut) {
      case 'active':
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
      case 'validee':
        return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200`;
      case 'en-attente-validation':
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200`;
      case 'refusee':
        return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200`;
      case 'brouillon':
        return `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200`;
      case 'terminee':
        return `${baseClasses} bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200`;
      case 'annulee':
        return `${baseClasses} bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200`;
      default:
        return baseClasses;
    }
  };

  const getStatusIcon = (statut: string) => {
    switch (statut) {
      case 'active':
        return <PlayIcon className="h-4 w-4" />;
      case 'validee':
        return <CheckCircleIcon className="h-4 w-4" />;
      case 'en-attente-validation':
        return <ClockIcon className="h-4 w-4" />;
      case 'refusee':
        return <XCircleIcon className="h-4 w-4" />;
      case 'brouillon':
        return <DocumentTextIcon className="h-4 w-4" />;
      case 'terminee':
        return <CheckCircleIcon className="h-4 w-4" />;
      case 'annulee':
        return <XCircleIcon className="h-4 w-4" />;
      default:
        return <ClockIcon className="h-4 w-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (type) {
      case 'banniere-accueil':
        return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200`;
      case 'mise-en-avant-produit':
        return `${baseClasses} bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200`;
      case 'story-popup':
        return `${baseClasses} bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200`;
      case 'banniere-categorie':
        return `${baseClasses} bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200`;
      case 'banniere-recherche':
        return `${baseClasses} bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200`;
      default:
        return baseClasses;
    }
  };

  const handleAction = (campagne: CampagnePublicitaire | null, action: typeof modalType) => {
    setSelectedCampagne(campagne);
    setModalType(action);
    
    if (action === 'create') {
      setFormData({
        nom: '',
        type: 'banniere-accueil',
        dateDebut: '',
        dateFin: '',
        budget: 50000,
        objectif: 'clics',
        ciblePage: '',
        cibleEmplacement: '',
        cibleAudience: '',
        titre: '',
        description: '',
        lienRedirection: '',
        texteBouton: '',
        image: null
      });
    } else if (action === 'edit' && campagne) {
      setFormData({
        nom: campagne.nom,
        type: campagne.type,
        dateDebut: campagne.dateDebut,
        dateFin: campagne.dateFin,
        budget: campagne.budget,
        objectif: campagne.objectif,
        ciblePage: campagne.cible.page,
        cibleEmplacement: campagne.cible.emplacement,
        cibleAudience: campagne.cible.audience || '',
        titre: campagne.contenu.titre,
        description: campagne.contenu.description,
        lienRedirection: campagne.contenu.lienRedirection,
        texteBouton: campagne.contenu.texteBouton || '',
        image: null
      });
    } else if (action === 'duplicate' && campagne) {
      setFormData({
        nom: `${campagne.nom} (Copie)`,
        type: campagne.type,
        dateDebut: '',
        dateFin: '',
        budget: campagne.budget,
        objectif: campagne.objectif,
        ciblePage: campagne.cible.page,
        cibleEmplacement: campagne.cible.emplacement,
        cibleAudience: campagne.cible.audience || '',
        titre: campagne.contenu.titre,
        description: campagne.contenu.description,
        lienRedirection: campagne.contenu.lienRedirection,
        texteBouton: campagne.contenu.texteBouton || '',
        image: null
      });
      setModalType('create');
    }
    
    setShowModal(true);
  };

  const confirmAction = () => {
    if (modalType === 'create') {
      const nouvelleCampagne: CampagnePublicitaire = {
        id: `PUB${String(campagnes.length + 1).padStart(3, '0')}`,
        nom: formData.nom,
        type: formData.type,
        statut: 'brouillon',
        dateCreation: new Date().toISOString().split('T')[0],
        dateDebut: formData.dateDebut,
        dateFin: formData.dateFin,
        budget: formData.budget,
        objectif: formData.objectif,
        cible: {
          page: formData.ciblePage,
          emplacement: formData.cibleEmplacement,
          audience: formData.cibleAudience
        },
        contenu: {
          image: formData.image?.name || 'image-placeholder.jpg',
          titre: formData.titre,
          description: formData.description,
          lienRedirection: formData.lienRedirection,
          texteBouton: formData.texteBouton
        },
        performance: {
          vues: 0,
          clics: 0,
          conversions: 0,
          ctr: 0,
          cout: 0
        }
      };
      setCampagnes(prev => [...prev, nouvelleCampagne]);
    } else if (modalType === 'edit' && selectedCampagne) {
      setCampagnes(prev => prev.map(c => 
        c.id === selectedCampagne.id ? {
          ...c,
          nom: formData.nom,
          type: formData.type,
          dateDebut: formData.dateDebut,
          dateFin: formData.dateFin,
          budget: formData.budget,
          objectif: formData.objectif,
          cible: {
            page: formData.ciblePage,
            emplacement: formData.cibleEmplacement,
            audience: formData.cibleAudience
          },
          contenu: {
            ...c.contenu,
            titre: formData.titre,
            description: formData.description,
            lienRedirection: formData.lienRedirection,
            texteBouton: formData.texteBouton,
            image: formData.image?.name || c.contenu.image
          }
        } : c
      ));
    } else if (modalType === 'delete' && selectedCampagne) {
      setCampagnes(prev => prev.filter(c => c.id !== selectedCampagne.id));
    }
    
    setShowModal(false);
    setSelectedCampagne(null);
  };

  const handleSubmitForValidation = (campagneId: string) => {
    setCampagnes(prev => prev.map(c => 
      c.id === campagneId ? { ...c, statut: 'en-attente-validation' as const } : c
    ));
    alert('Campagne soumise pour validation à l\'Admin Plateforme');
  };

  const handleCancelCampagne = (campagneId: string) => {
    setCampagnes(prev => prev.map(c => 
      c.id === campagneId ? { ...c, statut: 'annulee' as const } : c
    ));
  };

  const stats = {
    total: campagnes.length,
    actives: campagnes.filter(c => c.statut === 'active').length,
    enAttente: campagnes.filter(c => c.statut === 'en-attente-validation').length,
    brouillons: campagnes.filter(c => c.statut === 'brouillon').length,
    budgetTotal: campagnes.reduce((sum, c) => sum + c.budget, 0),
    vuesTotal: campagnes.reduce((sum, c) => sum + c.performance.vues, 0),
    clicsTotal: campagnes.reduce((sum, c) => sum + c.performance.clics, 0)
  };

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            {modalType === 'view' && selectedCampagne && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Détails de la campagne
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Nom de la campagne
                      </label>
                      <p className="text-gray-900 dark:text-white">{selectedCampagne.nom}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Type
                        </label>
                        <span className={getTypeBadge(selectedCampagne.type)}>
                          {selectedCampagne.type}
                        </span>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Statut
                        </label>
                        <span className={getStatusBadge(selectedCampagne.statut)}>
                          {getStatusIcon(selectedCampagne.statut)}
                          <span className="ml-1">{selectedCampagne.statut}</span>
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Date de début
                        </label>
                        <p className="text-gray-900 dark:text-white">
                          {new Date(selectedCampagne.dateDebut).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Date de fin
                        </label>
                        <p className="text-gray-900 dark:text-white">
                          {new Date(selectedCampagne.dateFin).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Budget
                        </label>
                        <p className="text-gray-900 dark:text-white">{formatMGA(selectedCampagne.budget)}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Objectif
                        </label>
                        <p className="text-gray-900 dark:text-white">{selectedCampagne.objectif}</p>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Ciblage
                      </label>
                      <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg space-y-1">
                        <p className="text-sm text-gray-900 dark:text-white">Page: {selectedCampagne.cible.page}</p>
                        <p className="text-sm text-gray-900 dark:text-white">Emplacement: {selectedCampagne.cible.emplacement}</p>
                        {selectedCampagne.cible.audience && (
                          <p className="text-sm text-gray-900 dark:text-white">Audience: {selectedCampagne.cible.audience}</p>
                        )}
                      </div>
                    </div>
                    {selectedCampagne.motifRefus && (
                      <div>
                        <label className="block text-sm font-medium text-red-700 dark:text-red-400">
                          Motif de refus
                        </label>
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                          <p className="text-red-700 dark:text-red-400">{selectedCampagne.motifRefus}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                        Performance
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                            {selectedCampagne.performance.vues.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Vues</div>
                        </div>
                        <div className="text-center p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                          <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                            {selectedCampagne.performance.clics}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Clics</div>
                        </div>
                        <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                            {selectedCampagne.performance.ctr}%
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">CTR</div>
                        </div>
                        <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                          <div className="text-lg font-bold text-orange-600 dark:text-orange-400">
                            {selectedCampagne.performance.conversions}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Conversions</div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Contenu publicitaire
                      </label>
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg space-y-2">
                        <div className="flex items-center space-x-2">
                          <PhotoIcon className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-900 dark:text-white">{selectedCampagne.contenu.image}</span>
                        </div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedCampagne.contenu.titre}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{selectedCampagne.contenu.description}</p>
                        <div className="flex items-center space-x-2">
                          <LinkIcon className="h-4 w-4 text-gray-400" />
                          <a 
                            href={selectedCampagne.contenu.lienRedirection}
                            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {selectedCampagne.contenu.lienRedirection}
                          </a>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Prévisualisation
                      </label>
                      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                        <PhotoIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Aperçu de la publicité "{selectedCampagne.type}"
                        </p>
                        <div className="mt-2 flex justify-center space-x-2">
                          <ComputerDesktopIcon className="h-5 w-5 text-gray-400" />
                          <DevicePhoneMobileIcon className="h-5 w-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {(modalType === 'create' || modalType === 'edit') && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {modalType === 'create' ? 'Créer une campagne publicitaire' : 'Modifier la campagne'}
                </h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Nom de la campagne *
                        </label>
                        <input
                          type="text"
                          value={formData.nom}
                          onChange={(e) => setFormData({...formData, nom: e.target.value})}
                          placeholder="Ex: Promotion Smartphones Noël"
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Type de publicité *
                        </label>
                        <select
                          value={formData.type}
                          onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                          <option value="banniere-accueil">Bannière page d'accueil</option>
                          <option value="mise-en-avant-produit">Mise en avant produit</option>
                          <option value="story-popup">Story/Pop-up</option>
                          <option value="banniere-categorie">Bannière catégorie</option>
                          <option value="banniere-recherche">Bannière recherche</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Date de début *
                          </label>
                          <input
                            type="date"
                            value={formData.dateDebut}
                            onChange={(e) => setFormData({...formData, dateDebut: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Date de fin *
                          </label>
                          <input
                            type="date"
                            value={formData.dateFin}
                            onChange={(e) => setFormData({...formData, dateFin: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Budget (MGA) *
                          </label>
                          <input
                            type="number"
                            value={formData.budget}
                            onChange={(e) => setFormData({...formData, budget: parseInt(e.target.value)})}
                            min="50000"
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Objectif *
                          </label>
                          <select
                            value={formData.objectif}
                            onChange={(e) => setFormData({...formData, objectif: e.target.value as any})}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          >
                            <option value="clics">Clics</option>
                            <option value="vues">Vues</option>
                            <option value="notoriete">Notoriété</option>
                            <option value="conversions">Conversions</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Page ciblée *
                        </label>
                        <input
                          type="text"
                          value={formData.ciblePage}
                          onChange={(e) => setFormData({...formData, ciblePage: e.target.value})}
                          placeholder="Ex: Accueil, Catégorie Électronique"
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Emplacement *
                        </label>
                        <input
                          type="text"
                          value={formData.cibleEmplacement}
                          onChange={(e) => setFormData({...formData, cibleEmplacement: e.target.value})}
                          placeholder="Ex: Bannière principale, Sidebar"
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Audience ciblée
                        </label>
                        <input
                          type="text"
                          value={formData.cibleAudience}
                          onChange={(e) => setFormData({...formData, cibleAudience: e.target.value})}
                          placeholder="Ex: Tous visiteurs, Mode féminine"
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Image/Bannière *
                        </label>
                        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                          <PhotoIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setFormData({...formData, image: e.target.files?.[0] || null})}
                            className="hidden"
                            id="image-upload"
                          />
                          <label
                            htmlFor="image-upload"
                            className="cursor-pointer text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                          >
                            Cliquez pour sélectionner une image
                          </label>
                          {formData.image && (
                            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                              {formData.image.name}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Titre *
                      </label>
                      <input
                        type="text"
                        value={formData.titre}
                        onChange={(e) => setFormData({...formData, titre: e.target.value})}
                        placeholder="Titre accrocheur de votre publicité"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Lien de redirection *
                      </label>
                      <input
                        type="url"
                        value={formData.lienRedirection}
                        onChange={(e) => setFormData({...formData, lienRedirection: e.target.value})}
                        placeholder="https://..."
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description *
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        rows={3}
                        placeholder="Description de votre publicité"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Texte du bouton
                      </label>
                      <input
                        type="text"
                        value={formData.texteBouton}
                        onChange={(e) => setFormData({...formData, texteBouton: e.target.value})}
                        placeholder="Ex: Voir les offres, Acheter maintenant"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {modalType === 'preview' && selectedCampagne && (
              <>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Prévisualisation de la campagne
                </h3>
                <div className="space-y-6">
                  <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg">
                    <div className="text-center">
                      <div className="w-full h-48 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                        <div className="text-white text-center">
                          <h3 className="text-xl font-bold mb-2">{selectedCampagne.contenu.titre}</h3>
                          <p className="text-sm mb-4">{selectedCampagne.contenu.description}</p>
                          {selectedCampagne.contenu.texteBouton && (
                            <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium">
                              {selectedCampagne.contenu.texteBouton}
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Aperçu simulé - Type: {selectedCampagne.type}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-center space-x-4">
                    <div className="text-center">
                      <ComputerDesktopIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Desktop</p>
                    </div>
                    <div className="text-center">
                      <DevicePhoneMobileIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Mobile</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {modalType === 'delete' && selectedCampagne && (
              <>
                <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-4">
                  Supprimer la campagne
                </h3>
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
                  <div className="flex items-center">
                    <ExclamationTriangleIcon className="h-5 w-5 text-red-500 mr-2" />
                    <p className="text-red-700 dark:text-red-400">
                      Cette action est irréversible. La campagne "{selectedCampagne.nom}" sera définitivement supprimée.
                    </p>
                  </div>
                </div>
              </>
            )}

            <div className="flex justify-end space-x-3 mt-6">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                {modalType === 'view' ? 'Fermer' : 'Annuler'}
              </Button>
              {modalType === 'view' && selectedCampagne && (
                <>
                  {(selectedCampagne.statut === 'brouillon' || selectedCampagne.statut === 'refusee') && (
                    <Button variant="outline" onClick={() => setModalType('edit')}>
                      Modifier
                    </Button>
                  )}
                  <Button variant="outline" onClick={() => setModalType('preview')}>
                    Prévisualiser
                  </Button>
                  <Button variant="outline" onClick={() => handleAction(selectedCampagne, 'duplicate')}>
                    Dupliquer
                  </Button>
                </>
              )}
              {modalType === 'preview' && (
                <Button variant="primary" onClick={() => setModalType('view')}>
                  Retour aux détails
                </Button>
              )}
              {(modalType === 'create' || modalType === 'edit') && (
                <Button variant="primary" onClick={confirmAction}>
                  {modalType === 'create' ? 'Créer la campagne' : 'Sauvegarder'}
                </Button>
              )}
              {modalType === 'delete' && (
                <Button variant="danger" onClick={confirmAction}>
                  Supprimer définitivement
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Publicité Boutique
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Créez et gérez vos campagnes publicitaires
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" onClick={() => setShowRules(true)}>
            <DocumentTextIcon className="h-4 w-4 mr-2" />
            Règles publicitaires
          </Button>
          <Button variant="primary" size="sm" onClick={() => handleAction(null, 'create')}>
            <PlusIcon className="h-4 w-4 mr-2" />
            Nouvelle campagne
          </Button>
        </div>
      </div>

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
            <MegaphoneIcon className="h-6 w-6 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Actives
              </p>
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                {stats.actives}
              </p>
            </div>
            <PlayIcon className="h-6 w-6 text-green-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                En attente
              </p>
              <p className="text-xl font-bold text-yellow-600 dark:text-yellow-400">
                {stats.enAttente}
              </p>
            </div>
            <ClockIcon className="h-6 w-6 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Brouillons
              </p>
              <p className="text-xl font-bold text-gray-600 dark:text-gray-400">
                {stats.brouillons}
              </p>
            </div>
            <DocumentTextIcon className="h-6 w-6 text-gray-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Budget total
              </p>
              <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                {formatMGA(stats.budgetTotal)}
              </p>
            </div>
            <BanknotesIcon className="h-6 w-6 text-purple-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Vues totales
              </p>
              <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {stats.vuesTotal.toLocaleString()}
              </p>
            </div>
            <EyeIcon className="h-6 w-6 text-indigo-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Clics totaux
              </p>
              <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {stats.clicsTotal}
              </p>
            </div>
            <ArrowTopRightOnSquareIcon className="h-6 w-6 text-emerald-500" />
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
                placeholder="Rechercher par nom de campagne..."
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
              <option value="brouillon">Brouillon</option>
              <option value="en-attente-validation">En attente</option>
              <option value="validee">Validée</option>
              <option value="active">Active</option>
              <option value="refusee">Refusée</option>
              <option value="terminee">Terminée</option>
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="tous">Tous les types</option>
              <option value="banniere-accueil">Bannière accueil</option>
              <option value="mise-en-avant-produit">Mise en avant produit</option>
              <option value="story-popup">Story/Pop-up</option>
              <option value="banniere-categorie">Bannière catégorie</option>
              <option value="banniere-recherche">Bannière recherche</option>
            </select>
          </div>
        </div>
      </div>

      {/* Liste des campagnes */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Campagne
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Période
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Budget
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredCampagnes.map((campagne) => (
                <tr key={campagne.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {campagne.nom}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        ID: {campagne.id}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getTypeBadge(campagne.type)}>
                      {campagne.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {new Date(campagne.dateDebut).toLocaleDateString('fr-FR')}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      au {new Date(campagne.dateFin).toLocaleDateString('fr-FR')}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {formatMGA(campagne.budget)}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {campagne.objectif}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getStatusBadge(campagne.statut)}>
                      {getStatusIcon(campagne.statut)}
                      <span className="ml-1">{campagne.statut}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {campagne.performance.vues.toLocaleString()} vues
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {campagne.performance.clics} clics ({campagne.performance.ctr}% CTR)
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAction(campagne, 'view')}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Voir détails"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      {(campagne.statut === 'brouillon' || campagne.statut === 'refusee') && (
                        <button
                          onClick={() => handleAction(campagne, 'edit')}
                          className="text-gray-600 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                          title="Modifier"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                      )}
                      {campagne.statut === 'brouillon' && (
                        <button
                          onClick={() => handleSubmitForValidation(campagne.id)}
                          className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                          title="Soumettre pour validation"
                        >
                          <CheckCircleIcon className="h-4 w-4" />
                        </button>
                      )}
                      {(campagne.statut === 'active' || campagne.statut === 'validee') && (
                        <button
                          onClick={() => handleCancelCampagne(campagne.id)}
                          className="text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
                          title="Annuler"
                        >
                          <PauseIcon className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleAction(campagne, 'duplicate')}
                        className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                        title="Dupliquer"
                      >
                        <DocumentDuplicateIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleAction(campagne, 'delete')}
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

      {/* Campagnes actives */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Campagnes actives
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {campagnes.filter(c => c.statut === 'active').map((campagne) => (
            <div key={campagne.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                    {campagne.nom}
                  </h3>
                  <span className={getTypeBadge(campagne.type)}>
                    {campagne.type}
                  </span>
                </div>
                <span className={getStatusBadge(campagne.statut)}>
                  {campagne.statut}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Vues:</span>
                  <span className="text-gray-900 dark:text-white">{campagne.performance.vues.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Clics:</span>
                  <span className="text-gray-900 dark:text-white">{campagne.performance.clics}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">CTR:</span>
                  <span className="text-gray-900 dark:text-white">{campagne.performance.ctr}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Fin:</span>
                  <span className="text-gray-900 dark:text-white">
                    {new Date(campagne.dateFin).toLocaleDateString('fr-FR')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal des règles publicitaires */}
      {showRules && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                Règles et Standards Publicitaires
              </h3>
              <div className="space-y-6">
                {reglesPublicitaires.map((section, index) => (
                  <div key={index}>
                    <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-3">
                      {section.categorie}
                    </h4>
                    <ul className="space-y-2">
                      {section.regles.map((regle, rIndex) => (
                        <li key={rIndex} className="flex items-start space-x-2">
                          <CheckCircleIcon className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">{regle}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-6">
                <Button variant="primary" onClick={() => setShowRules(false)}>
                  J'ai compris
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {renderModal()}
    </div>
  );
};