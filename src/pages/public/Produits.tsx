import React from 'react';

export const Produits: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Bienvenue dans Produits
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Cette page sera développée prochainement avec le catalogue de produits complet.
          </p>
        </div>
      </div>
    </div>
  );
};