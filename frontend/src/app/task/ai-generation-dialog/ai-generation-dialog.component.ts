import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AIService } from '../../core/services/ai.service';

interface DialogData {
  projectId: string;
}

@Component({
  selector: 'app-ai-generation-dialog',
  templateUrl: './ai-generation-dialog.component.html',
  styleUrls: ['./ai-generation-dialog.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AiGenerationDialogComponent implements OnInit {
  description = '';
  formErrors: { description?: string } = {};
  loading = false;
  error: string | null = null;

  quickPrompts = [
    { label: 'Architecture & Base de données', text: 'Conception de l\'architecture backend, modèle relationnel PostgreSQL, scripts de migration Flyway et sécurisation JWT.' },
    { label: 'Développement API REST', text: 'Implémentation des endpoints REST Spring Boot, services métier, validation des DTOs et gestion centralisée des erreurs.' },
    { label: 'Interface Angular & UX', text: 'Développement de l\'interface utilisateur Angular 21, formulaires réactifs, intégration TailwindCSS et gestion des états.' },
    { label: 'Tests & Documentation', text: 'Rédaction des tests unitaires et d\'intégration, documentation OpenAPI/Swagger, et rédaction du mémoire académique.' }
  ];

  constructor(
    private aiService: AIService,
    public dialogRef: MatDialogRef<AiGenerationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {}

  ngOnInit(): void {}

  applyPrompt(text: string): void {
    this.description = text;
    this.formErrors = {};
  }

  generate(): void {
    this.formErrors = {};
    
    if (!this.description || this.description.length < 20) {
      this.formErrors.description = 'Description trop courte (minimum 20 caractères)';
      return;
    }

    this.loading = true;
    this.error = null;

    this.aiService.generateTasks(this.data.projectId, this.description).subscribe({
      next: (response) => {
        this.dialogRef.close({ generationId: response.generationId });
      },
      error: (err) => {
        this.error = err?.message || 'Erreur lors de la generation. Veuillez reessayer.';
        this.loading = false;
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}