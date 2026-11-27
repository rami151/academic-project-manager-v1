import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface SampleTask {
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  title: string;
  days: number;
  assignee?: string;
  aiGenerated?: boolean;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

interface SampleProject {
  id: string;
  category: string;
  title: string;
  statement: string;
  progressPercent: number;
  totalDays: number;
  tasks: SampleTask[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Swiss Academic Monograph Hero -->
    <section class="relative bg-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div class="grid lg:grid-cols-12 gap-12 items-start">
          <!-- Left Column: Manifesto & Editorial Thesis -->
          <div class="lg:col-span-6 space-y-7">
            <div class="space-y-4">
              <div class="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500">
                <span class="w-2 h-2 rounded-full bg-blue-600"></span>
                <span>Gestion de Projets de Fin d'Études & PFA</span>
              </div>
              <h1 class="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-slate-900 tracking-tight leading-[1.08]">
                Pilotez vos projets académiques avec rigueur et méthode.
              </h1>
              <p class="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                Academic PM élimine l'inertie de démarrage des travaux d'étudiants. 
                Transformez un sujet brut en plan d'action estimé par IA en moins de deux minutes, 
                puis suivez chaque jalon jusqu'à la soutenance finale.
              </p>
            </div>

            <!-- Primary CTAs -->
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a 
                routerLink="/auth/login" 
                class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-semibold uppercase tracking-wider rounded-lg shadow-sm transition-colors inline-flex items-center gap-2"
              >
                <span>Accéder à l'espace de travail</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </a>
              <a 
                routerLink="/auth/register" 
                class="px-5 py-2.5 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider rounded-lg border border-slate-200 transition-colors"
              >
                Créer un compte
              </a>
            </div>

            <!-- Proof Points -->
            <div class="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4 text-xs">
              <div>
                <span class="block font-mono text-lg font-bold text-slate-900 tabular-nums">&lt; 2 min</span>
                <span class="text-[11px] text-slate-500">Du sujet brut au backlog complet</span>
              </div>
              <div>
                <span class="block font-mono text-lg font-bold text-blue-600 tabular-nums">100%</span>
                <span class="text-[11px] text-slate-500">Traçabilité des jalons de soutenance</span>
              </div>
              <div>
                <span class="block font-mono text-lg font-bold text-slate-900 tabular-nums">0 Enterprise</span>
                <span class="text-[11px] text-slate-500">Focalisé sur l'essentiel académique</span>
              </div>
            </div>
          </div>

          <!-- Right Column: Interactive Mechanical Demonstration -->
          <div class="lg:col-span-6">
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <!-- Interactive Switcher Header -->
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
                <div>
                  <span class="text-[10px] font-mono uppercase tracking-wider text-slate-400">Démonstration en direct</span>
                  <h3 class="text-xs font-bold text-slate-900">Décomposition de sujet réel</h3>
                </div>

                <!-- Project Selector Tabs -->
                <div class="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200">
                  @for (project of sampleProjects; track project.id) {
                    <button 
                      type="button" 
                      (click)="activeProjectId = project.id"
                      class="px-2.5 py-1 text-[11px] font-medium rounded transition-colors"
                      [class]="activeProjectId === project.id ? 'bg-slate-900 text-white font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'"
                    >
                      {{ project.category }}
                    </button>
                  }
                </div>
              </div>

              <!-- Raw Subject Statement Box -->
              <div class="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5">
                <div class="flex items-center justify-between text-[11px]">
                  <span class="font-mono text-[10px] uppercase tracking-wider text-slate-500">Énoncé académique soumis à l'IA:</span>
                  <span class="font-mono text-[10px] text-slate-400 tabular-nums">{{ activeProject.totalDays }}j estimés</span>
                </div>
                <p class="text-xs text-slate-700 italic leading-relaxed">
                  "{{ activeProject.statement }}"
                </p>
              </div>

              <!-- Resulting Kanban Miniature -->
              <div class="space-y-2.5 pt-1">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-slate-800 text-xs">Plan d'action décomposé</span>
                  <span class="font-mono text-[11px] text-blue-700 font-semibold tabular-nums">
                    {{ activeProject.progressPercent }}% complété
                  </span>
                </div>

                <!-- Tasks Stack -->
                <div class="space-y-2">
                  @for (task of activeProject.tasks; track task.title) {
                    <div 
                      class="bg-white border rounded-lg p-3 transition-colors flex items-center justify-between gap-3 shadow-2xs"
                      [class]="task.status === 'DONE' ? 'border-emerald-200/80 bg-emerald-50/20' : task.status === 'IN_PROGRESS' ? 'border-blue-300' : 'border-slate-200'"
                    >
                      <div class="space-y-1 flex-1 min-w-0">
                        <div class="flex items-center gap-1.5 flex-wrap">
                          <span 
                            class="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase border"
                            [class]="task.status === 'DONE' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : task.status === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-slate-50 text-slate-600 border-slate-200'"
                          >
                            {{ task.status === 'DONE' ? 'Terminé' : task.status === 'IN_PROGRESS' ? 'En cours' : 'À faire' }}
                          </span>
                          @if (task.aiGenerated) {
                            <span class="px-1 py-0.2 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[9px] font-mono font-semibold">
                              IA
                            </span>
                          }
                          <span class="text-xs font-semibold text-slate-900 truncate">{{ task.title }}</span>
                        </div>
                        @if (task.assignee) {
                          <div class="text-[10px] text-slate-500 font-mono">
                            Assigné: <span class="text-slate-800 font-medium">{{ task.assignee }}</span>
                          </div>
                        }
                      </div>

                      <div class="font-mono text-xs font-bold text-slate-500 tabular-nums flex-shrink-0">
                        {{ task.days }}j
                      </div>
                    </div>
                  }
                </div>
              </div>

              <!-- Quick CTA Footer in Plate -->
              <div class="pt-2 flex justify-between items-center text-[11px] text-slate-500 font-mono border-t border-slate-200">
                <span>Modèle IA: Llama 3.3 70B via Groq API</span>
                <a routerLink="/auth/login" class="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1">
                  Tester ce flux &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Three Disciplines Section -->
    <section class="py-20 bg-slate-50 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-12">
          <div class="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5">
            <span>Protocole Méthodologique</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Conçu pour les exigences du calendrier universitaire
          </h2>
          <p class="text-sm text-slate-600 mt-2 font-normal leading-relaxed">
            Une architecture pensée pour le travail en binôme et la supervision professorale, 
            éliminant la lourdeur des outils d'entreprise au profit de la rigueur opérationnelle.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <!-- Pillar 1 -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-3">
            <div class="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 font-mono font-bold text-xs">
              01
            </div>
            <h3 class="text-base font-bold text-slate-900">Décomposition de sujet par IA</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Saisissez l'énoncé du projet fourni par l'encadrant. Le modèle extrait les modules d'ingénierie, ordonnance les dépendances et génère des estimations réalistes prêtes à être importées.
            </p>
          </div>

          <!-- Pillar 2 -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-3">
            <div class="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-mono font-bold text-xs">
              02
            </div>
            <h3 class="text-base font-bold text-slate-900">Tableau Kanban Angular CDK</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Déplacement tactile des tâches sans latence. Calcul automatique de la charge restante par colonne, gestion des pièces jointes techniques (jusqu'à 10 Mo) et fil de discussion par tâche.
            </p>
          </div>

          <!-- Pillar 3 -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-3">
            <div class="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-mono font-bold text-xs">
              03
            </div>
            <h3 class="text-base font-bold text-slate-900">Supervision & Délais Fermes</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Droits d'accès distincts (Enseignant / Étudiant / Administrateur). Détection automatique des tâches en souffrance par rapport à la date de soutenance et indicateurs de vélocité.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Dual Role Perspectives Section -->
    <section class="py-16 bg-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-8 items-stretch">
          <!-- Student Role Box -->
          <div class="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <div class="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500">
              <span class="w-2 h-2 rounded-full bg-slate-800"></span>
              <span>Perspective Étudiant</span>
            </div>
            <h3 class="text-base font-bold text-slate-900">Clarté absolue sur les livrables du binôme</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Fini l'incertitude sur la répartition du travail. Chaque tâche possède son propriétaire, son estimation en jours et ses critères de validation. L'IA aide à découper les fonctionnalités complexes en unités de travail gérables.
            </p>
            <div class="pt-2 text-[11px] font-mono text-slate-500">
              ✓ Génération en 1 clic &middot; ✓ Pièces jointes &middot; ✓ Synchronisation temps réel
            </div>
          </div>

          <!-- Supervisor Role Box -->
          <div class="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <div class="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500">
              <span class="w-2 h-2 rounded-full bg-blue-600"></span>
              <span>Perspective Encadrant & Enseignant</span>
            </div>
            <h3 class="text-base font-bold text-slate-900">Visibilité sans surcharge administrative</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Suivez l'avancement de plusieurs promotions simultanément sans exiger des réunions quotidiennes. Consultez les tâches en retard, annotez les rapports déposés et validez les étapes clés directement en ligne.
            </p>
            <div class="pt-2 text-[11px] font-mono text-slate-500">
              ✓ Suivi multi-projets &middot; ✓ Alertes de retard &middot; ✓ Commentaires d'évaluation
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Academic Footer -->
    <footer class="bg-white py-12 text-xs text-slate-500">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div class="flex items-center gap-2.5">
          <div class="w-6 h-6 bg-slate-900 text-white rounded text-[10px] font-mono font-bold flex items-center justify-center">AP</div>
          <span class="font-bold text-slate-900">Academic Project Manager</span>
          <span class="text-slate-300">|</span>
          <span>Projet de Fin d'Année & Capstone</span>
        </div>
        <p class="text-slate-500 text-[11px]">
          Faculté des Sciences de Monastir &middot; Architecture Spring Boot 4.0.4 & Angular 21
        </p>
      </div>
    </footer>
  `
})
export class HomeComponent {
  activeProjectId = 'pfe-cs';

  sampleProjects: SampleProject[] = [
    {
      id: 'pfe-cs',
      category: 'PFE Informatique',
      title: 'Système Distribué & Microservices',
      statement: 'Plateforme distribuée de gestion de charges de calculs académiques avec Spring Boot, Kafka et PostgreSQL.',
      progressPercent: 75,
      totalDays: 10,
      tasks: [
        {
          status: 'DONE',
          title: 'Spécification de l\'architecture REST & Schéma DB Flyway',
          days: 2,
          assignee: 'Rami K.',
          priority: 'HIGH'
        },
        {
          status: 'DONE',
          title: 'Configuration Docker Compose & Sécurité JWT',
          days: 1,
          assignee: 'Rami K.',
          priority: 'MEDIUM'
        },
        {
          status: 'IN_PROGRESS',
          title: 'Tableau Kanban Angular CDK & Drag and Drop',
          days: 4,
          assignee: 'Rami K.',
          priority: 'HIGH'
        },
        {
          status: 'TODO',
          title: 'Moteur de décomposition IA via API Groq Llama 3.3',
          days: 3,
          aiGenerated: true,
          priority: 'MEDIUM'
        }
      ]
    },
    {
      id: 'pfa-data',
      category: 'Recherche / IA',
      title: 'Classification Biomédicale Multimodale',
      statement: 'Pipeline de traitement de documents biomédicaux avec modèles Transformers et indexation vectorielle.',
      progressPercent: 50,
      totalDays: 14,
      tasks: [
        {
          status: 'DONE',
          title: 'Extraction et nettoyage du corpus PubMed',
          days: 3,
          assignee: 'Yassine B.',
          priority: 'HIGH'
        },
        {
          status: 'IN_PROGRESS',
          title: 'Fine-tuning du modèle Transformer & Optimisation LoRA',
          days: 5,
          assignee: 'Yassine B.',
          priority: 'HIGH'
        },
        {
          status: 'TODO',
          title: 'Calcul des métriques F1-Score et matrice de confusion',
          days: 2,
          aiGenerated: true,
          priority: 'MEDIUM'
        },
        {
          status: 'TODO',
          title: 'Rédaction du chapitre méthodologique sous LaTeX',
          days: 4,
          aiGenerated: true,
          priority: 'LOW'
        }
      ]
    },
    {
      id: 'pfa-telecom',
      category: 'PFA Réseaux',
      title: 'Supervision & Sécurité Périmétrique',
      statement: 'Déploiement d\'une passerelle sécurisée avec détection d\'intrusion Snort et alertes temps réel.',
      progressPercent: 35,
      totalDays: 9,
      tasks: [
        {
          status: 'DONE',
          title: 'Topologie de test sous GNS3 et adressage VLAN',
          days: 2,
          assignee: 'Sarah M.',
          priority: 'MEDIUM'
        },
        {
          status: 'IN_PROGRESS',
          title: 'Configuration des sondes Snort et règles de filtrage',
          days: 3,
          assignee: 'Sarah M.',
          priority: 'HIGH'
        },
        {
          status: 'TODO',
          title: 'Script de corrélation d\'alertes et notifications',
          days: 2,
          aiGenerated: true,
          priority: 'MEDIUM'
        },
        {
          status: 'TODO',
          title: 'Rapport d\'audit et validation de la surface d\'attaque',
          days: 2,
          aiGenerated: true,
          priority: 'LOW'
        }
      ]
    }
  ];

  get activeProject(): SampleProject {
    return this.sampleProjects.find(p => p.id === this.activeProjectId) || this.sampleProjects[0];
  }
}
