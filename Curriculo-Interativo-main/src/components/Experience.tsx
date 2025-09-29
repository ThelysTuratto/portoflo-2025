import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Calendar, ChevronDown, ChevronUp } from "lucide-react";

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  type?: string;
  details: string[];
  skills: string[];
}

const Experience = () => {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const experiences: ExperienceItem[] = [
    {
      company: '',
      role: 'App de Sorteio',
      period: 'Jun 2025 ',
      location: '',
      type: 'Um app desenvolvido em Kotlin para sortear um número aleatoriamente',
      details: [
        'Implementar algoritmo de geração de números aleatórios com Kotlin',
        'Desenvolver interface intuitiva para interação do usuário',
        'Garantir a validação e exibição dos resultados do sorteio',
        'Criar lógica de eventos para diferentes cenários de uso'
      ],
      skills: ['', 'Java', 'Kotlin', 'Gerenciamento de Projetos']
    },
    {
      company: 'Aplicativo de Lista',
      role: '',
      period: 'Jun 2025 ',
      location: '',
      type: 'Um app desenvolvido em Kotlin para criação de uma lista de coisas que o usuário quer colocar',
      details: [
        'Implementar sistema de criação, edição e exclusão de tarefas',
        'Desenvolver persistência de dados local utilizando armazenamento interno',
        'Criar interface responsiva e amigável para gerenciamento de listas',
        'Garantir funcionamento offline com recuperação dos dados salvos'
      ],
      skills: ['Kotlin', 'Android Studio', 'LocalStorage']
    },
    {
      company: 'Verificador Par ou Ímpar - App',
      role: '',
      period: 'set 2025',
      location: '',
      type: 'Um simples aplicativo para verficar se determinado número é par ou ímpar desenvolvido em kotlin',
      details: [
        'Implementar lógica condicional para verificação de números pares e ímpares',
        'Desenvolver fluxo de entrada de dados dinâmico a partir da interação do usuário',
        'Exibir resultados de forma clara na interface do aplicativo',
        'Estruturar código em Kotlin seguindo boas práticas de organização'
      ],
      skills: ['Kotlin', 'Android Studio', 'Input do usuário']
    }
  ];

  const toggleExpanded = (index: number) => {
    setExpandedItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section id="experiencia" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-hero-text mb-4">
            Projetos Recentes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Mais de 2 anos de experiência em tecnologia da informação e análise de sistemas
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Linha do tempo */}
            <div className="absolute left-8 top-0 h-full w-0.5 bg-gradient-to-b from-primary via-primary-glow to-primary/20"></div>
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div 
                  key={index} 
                  className="relative animate-slide-in-right"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Ponto da linha do tempo */}
                  <div className="absolute left-6 top-6 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg z-10"></div>
                  
                  <Card className="ml-16 hover-lift group cursor-pointer" onClick={() => toggleExpanded(index)}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-xl group-hover:text-primary transition-colors">
                            <span translate="no">{exp.role}</span>
                          </CardTitle>
                          <CardDescription className="text-lg font-semibold text-primary mt-1">
                            <span translate="no">{exp.company}</span>
                          </CardDescription>
                          
                          <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span translate="no">{exp.period}</span>
                            </div>
                            {exp.location && (
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span translate="no">{exp.location}</span>
                              </div>
                            )}
                            {exp.type && (
                              <Badge variant="outline" className="text-xs" translate="no">
                                {exp.type}
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <Button variant="ghost" size="sm" className="ml-4">
                          {expandedItems.includes(index) ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </CardHeader>

                    {expandedItems.includes(index) && (
                      <CardContent className="animate-fade-in-up">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wide" translate="no">
                              Principais Responsabilidades
                            </h4>
                            <ul className="space-y-2">
                              {exp.details.map((detail, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                                  <span className="text-muted-foreground" translate="no">{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wide" translate="no">
                              Tecnologias & Competências
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.skills.map((skill, idx) => (
                                <Badge key={idx} variant="secondary" className="text-xs" translate="no">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-16 animate-fade-in-up">
          <p className="text-muted-foreground">
            <Briefcase className="w-5 h-5 inline mr-2" />
            <span translate="no">Experiência sólida em <strong className="text-primary">análise de sistemas</strong>, 
            <strong className="text-primary"> infraestrutura</strong> e 
            <strong className="text-primary"> gerenciamento de projetos</strong></span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;