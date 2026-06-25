import { Component, input } from '@angular/core';
import { Palestrante } from '../../interfaces/palestrante';

@Component({
  selector: 'app-palestrantes-card',
  imports: [],
  templateUrl: './palestrantes-card.html',
  styleUrl: './palestrantes-card.scss',
})
export class PalestrantesCard {
  palestrante = input.required<Palestrante>();

  trilhaClass(): string {
    const map: Record<string, string> = {
      'Frontend':               'trilha-frontend',
      'Backend':                'trilha-backend',
      'Arquitetura':            'trilha-arquitetura',
      'Mobile':                 'trilha-mobile',
      'Cloud & DevOps':         'trilha-devops',
      'Performance':            'trilha-performance',
      'UX & Acessibilidade':    'trilha-ux',
      'Inteligência Artificial':'trilha-ia',
    };
    return map[this.palestrante().trilha] ?? '';
  }

  nivelClass(): string {
    const map: Record<string, string> = {
      'Iniciante':     'nivel-iniciante',
      'Intermediário': 'nivel-intermediario',
      'Avançado':      'nivel-avancado',
    };
    return map[this.palestrante().nivel] ?? '';
  }
}
