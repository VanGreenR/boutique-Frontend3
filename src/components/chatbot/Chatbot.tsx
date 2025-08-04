import React, { useState, useRef, useEffect } from 'react';
import { 
  ChatBubbleLeftRightIcon, 
  XMarkIcon, 
  PaperAirplaneIcon,
  UserIcon,
  ComputerDesktopIcon
} from '@heroicons/react/24/outline';
import { Button } from '../common/Button';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatbotProps {
  context?: 'public' | 'boutique';
  boutiqueId?: string;
}

export const Chatbot: React.FC<ChatbotProps> = ({ context = 'public', boutiqueId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: context === 'public' 
        ? 'Bonjour ! Je suis votre assistant virtuel. Comment puis-je vous aider aujourd\'hui ?'
        : 'Bonjour ! Je suis l\'assistant de votre boutique. Comment puis-je vous aider ?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Réponses contextuelles selon l'espace
    if (context === 'public') {
      if (message.includes('commande') || message.includes('commander')) {
        return 'Pour passer une commande, parcourez nos boutiques, ajoutez des produits à votre panier et suivez le processus de commande. Vous pouvez payer par Mobile Money ou en espèces à la livraison.';
      }
      if (message.includes('paiement') || message.includes('payer')) {
        return 'Nous acceptons deux modes de paiement : Mobile Money pour un paiement immédiat et sécurisé, ou paiement en espèces à la livraison.';
      }
      if (message.includes('livraison') || message.includes('livrer')) {
        return 'Nos boutiques partenaires proposent différentes options de livraison. Les délais varient selon votre localisation et la boutique choisie.';
      }
      if (message.includes('boutique') || message.includes('magasin')) {
        return 'Vous pouvez explorer toutes nos boutiques partenaires depuis la page d\'accueil. Chaque boutique a sa spécialité et ses produits uniques.';
      }
      if (message.includes('compte') || message.includes('inscription')) {
        return 'Vous pouvez commander sans créer de compte ! Mais si vous souhaitez vous inscrire, cliquez sur "S\'inscrire" pour bénéficier d\'avantages supplémentaires.';
      }
      if (message.includes('suivi') || message.includes('suivre')) {
        return 'Vous pouvez suivre vos boutiques préférées pour recevoir des notifications sur leurs nouveautés et promotions, même sans compte !';
      }
      return 'Je peux vous aider avec vos commandes, les modes de paiement, la livraison, ou toute autre question sur notre plateforme. Que souhaitez-vous savoir ?';
    } else {
      // Réponses pour l'espace boutique
      if (message.includes('produit') || message.includes('stock')) {
        return 'Pour gérer vos produits, rendez-vous dans la section "Produits" de votre tableau de bord. Vous pouvez ajouter, modifier ou supprimer vos articles.';
      }
      if (message.includes('commande') || message.includes('vente')) {
        return 'Consultez la section "Commandes" pour voir toutes vos ventes en cours, les statuts de livraison et l\'historique des transactions.';
      }
      if (message.includes('promotion') || message.includes('publicité')) {
        return 'Créez des promotions attractives dans la section "Promotions" et gérez vos campagnes publicitaires dans "Ma Boutique > Publicité".';
      }
      if (message.includes('paiement') || message.includes('argent')) {
        return 'Vos paiements sont gérés dans "Ma Boutique > Paiement". Vous recevez les fonds via Mobile Money après chaque vente confirmée.';
      }
      if (message.includes('client') || message.includes('crm')) {
        return 'Utilisez notre système CRM dans "Ma Boutique > CRM" pour gérer vos relations clients et convertir les visiteurs en acheteurs.';
      }
      return 'Je peux vous aider avec la gestion de votre boutique : produits, commandes, promotions, paiements, ou paramètres. Que voulez-vous savoir ?';
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulation de frappe du bot
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);

      // Si c'est l'espace public et qu'il y a une boutique concernée, notifier
      if (context === 'public' && boutiqueId) {
        console.log(`Notification envoyée à la boutique ${boutiqueId} pour la conversation`);
      }
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = context === 'public' 
    ? [
        'Comment commander ?',
        'Modes de paiement',
        'Suivi de commande',
        'Créer un compte'
      ]
    : [
        'Ajouter un produit',
        'Voir mes commandes',
        'Créer une promotion',
        'Paramètres boutique'
      ];

  return (
    <>
      {/* Bouton flottant */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
        >
          <ChatBubbleLeftRightIcon className="h-6 w-6" />
        </button>
      )}

      {/* Fenêtre de chat */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-blue-600 text-white rounded-t-xl">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <ComputerDesktopIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Assistant Virtuel</h3>
                <p className="text-xs text-blue-100">En ligne</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-2 max-w-[80%] ${
                  message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    message.sender === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                  }`}>
                    {message.sender === 'user' ? (
                      <UserIcon className="h-4 w-4" />
                    ) : (
                      <ComputerDesktopIcon className="h-4 w-4" />
                    )}
                  </div>
                  <div className={`p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                  }`}>
                    <p className="text-sm">{message.text}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {message.timestamp.toLocaleTimeString('fr-FR', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <div className="w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center">
                    <ComputerDesktopIcon className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Actions rapides */}
          {messages.length === 1 && (
            <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Questions fréquentes :</p>
              <div className="flex flex-wrap gap-1">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => setInputMessage(action)}
                    className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Tapez votre message..."
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-2 rounded-lg transition-colors"
              >
                <PaperAirplaneIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};