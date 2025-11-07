'use client'

import { useState } from 'react'
import './globals.css'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">IW</span>
              </div>
              <span className="text-white font-bold text-xl">Intelliwave</span>
            </div>

            <div className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-300 hover:text-purple-400 transition">Services</a>
              <a href="#solutions" className="text-gray-300 hover:text-purple-400 transition">Solutions</a>
              <a href="#process" className="text-gray-300 hover:text-purple-400 transition">Processus</a>
              <a href="#contact" className="text-gray-300 hover:text-purple-400 transition">Contact</a>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#services" className="block px-3 py-2 text-gray-300 hover:text-purple-400">Services</a>
              <a href="#solutions" className="block px-3 py-2 text-gray-300 hover:text-purple-400">Solutions</a>
              <a href="#process" className="block px-3 py-2 text-gray-300 hover:text-purple-400">Processus</a>
              <a href="#contact" className="block px-3 py-2 text-gray-300 hover:text-purple-400">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Transformez votre entreprise avec
            <span className="block bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
              l'Intelligence Artificielle
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Automatisation IA avec n8n et chatbots intelligents sur mesure pour propulser votre croissance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:scale-105 transition transform">
              Démarrer votre projet
            </a>
            <a href="#solutions" className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition">
              Découvrir nos solutions
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Nos Services
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:bg-white/10 transition">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Automatisation n8n</h3>
              <p className="text-gray-300 leading-relaxed">
                Optimisez vos processus métier avec des workflows intelligents. Connectez vos outils, automatisez vos tâches répétitives et gagnez un temps précieux grâce à notre expertise n8n.
              </p>
              <ul className="mt-6 space-y-2 text-gray-300">
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">✓</span>
                  <span>Intégration multi-applications</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">✓</span>
                  <span>Workflows sur mesure</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">✓</span>
                  <span>Maintenance et support</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:bg-white/10 transition">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Chatbots Sur Mesure</h3>
              <p className="text-gray-300 leading-relaxed">
                Créez des expériences conversationnelles uniques avec des chatbots IA personnalisés. Améliorez votre service client, augmentez vos conversions et disponibles 24/7.
              </p>
              <ul className="mt-6 space-y-2 text-gray-300">
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">✓</span>
                  <span>IA conversationnelle avancée</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">✓</span>
                  <span>Multi-plateforme (Web, WhatsApp, Messenger)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">✓</span>
                  <span>Formation continue & analytics</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Solutions par Secteur
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🏢",
                title: "E-commerce",
                description: "Automatisez la gestion des commandes, support client 24/7, recommandations personnalisées"
              },
              {
                icon: "🏥",
                title: "Santé & Bien-être",
                description: "Prise de rendez-vous automatique, suivi patients, rappels de traitement"
              },
              {
                icon: "🏦",
                title: "Finance",
                description: "Traitement automatisé des demandes, chatbots bancaires, conformité réglementaire"
              },
              {
                icon: "🎓",
                title: "Éducation",
                description: "Assistants pédagogiques, gestion administrative, support étudiant personnalisé"
              },
              {
                icon: "🏨",
                title: "Hôtellerie",
                description: "Réservations automatiques, conciergerie virtuelle, recommandations personnalisées"
              },
              {
                icon: "🚀",
                title: "Startups & Tech",
                description: "Workflows agiles, intégrations API, support technique automatisé"
              }
            ].map((solution, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:bg-white/10 transition hover:scale-105 transform">
                <div className="text-4xl mb-4">{solution.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{solution.title}</h3>
                <p className="text-gray-300">{solution.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Notre Processus
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Analyse",
                description: "Audit de vos besoins et définition des objectifs"
              },
              {
                step: "02",
                title: "Conception",
                description: "Design des workflows et architecture IA"
              },
              {
                step: "03",
                title: "Développement",
                description: "Création et intégration des solutions"
              },
              {
                step: "04",
                title: "Déploiement",
                description: "Mise en production et formation"
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text mb-2">
                85%
              </div>
              <p className="text-gray-300 text-lg">Réduction du temps de traitement</p>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text mb-2">
                24/7
              </div>
              <p className="text-gray-300 text-lg">Disponibilité de vos services</p>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text mb-2">
                300%
              </div>
              <p className="text-gray-300 text-lg">ROI moyen sur 12 mois</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-8">
            Prêt à transformer votre entreprise ?
          </h2>
          <p className="text-xl text-gray-300 text-center mb-12">
            Discutons de votre projet et découvrez comment l'IA peut propulser votre croissance
          </p>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Nom"
                className="w-full px-4 py-3 bg-white/10 border border-purple-500/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition"
              />
              <input
                type="text"
                placeholder="Entreprise"
                className="w-full px-4 py-3 bg-white/10 border border-purple-500/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition"
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 bg-white/10 border border-purple-500/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition"
            />
            <input
              type="tel"
              placeholder="Téléphone"
              className="w-full px-4 py-3 bg-white/10 border border-purple-500/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition"
            />
            <textarea
              placeholder="Décrivez votre projet..."
              rows="5"
              className="w-full px-4 py-3 bg-white/10 border border-purple-500/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition resize-none"
            ></textarea>
            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:scale-105 transition transform"
            >
              Envoyer ma demande
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-black/40 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">IW</span>
            </div>
            <span className="text-white font-bold text-xl">Intelliwave</span>
          </div>
          <p className="text-gray-400 mb-4">
            Agence d'automatisation IA & Chatbots sur mesure
          </p>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-gray-400 hover:text-purple-400 transition">LinkedIn</a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition">GitHub</a>
          </div>
          <p className="text-gray-500 text-sm">
            © 2024 Intelliwave. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  )
}
