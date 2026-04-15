import { Component, OnDestroy, OnInit } from '@angular/core';

type Language = 'en' | 'es' | 'pt';

type ProjectCard = {
  category: string;
  title: string;
  description: string;
  gradient: string;
};

type CarouselSlide = {
  title: string;
  location: string;
  description: string;
  gradient: string;
};

type ContactItem = {
  label: string;
  value: string;
  href: string;
};

type Translation = {
  brandSubtitle: string;
  nav: {
    work: string;
    completed: string;
    contact: string;
  };
  hero: {
    kicker: string;
    title: string;
    text: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: string[];
  };
  work: {
    kicker: string;
    title: string;
    text: string;
    projects: ProjectCard[];
  };
  completed: {
    kicker: string;
    title: string;
    text: string;
    slides: CarouselSlide[];
    previous: string;
    next: string;
  };
  contact: {
    kicker: string;
    title: string;
    text: string;
    phoneCta: string;
    messageCta: string;
    cards: ContactItem[];
  };
};

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  protected currentLanguage: Language = 'en';
  protected currentSlideIndex = 0;
  private autoplayId: ReturnType<typeof setInterval> | null = null;

  protected readonly languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'es', label: 'ES' },
    { code: 'pt', label: 'PT' }
  ];

  protected readonly translations: Record<Language, Translation> = {
    en: {
      brandSubtitle: 'Painting, remodeling and construction services',
      nav: {
        work: 'Portfolio',
        completed: 'Completed Works',
        contact: 'Contact'
      },
      hero: {
        kicker: 'Visual-first presentation for clients ready to call or message.',
        title: 'Painting, remodeling and construction work presented with a strong portfolio and direct contact.',
        text: 'Color Smart is designed to show finished work clearly, build trust fast and make it easy for potential clients in the U.S. to get in touch.',
        primaryCta: 'Call now',
        secondaryCta: 'See completed works',
        highlights: [
          'Portfolio-driven presentation',
          'Direct phone and message contact',
          'Residential and commercial jobs'
        ]
      },
      work: {
        kicker: 'Portfolio',
        title: 'Selected service categories and featured visuals',
        text: 'Use this area to display the main types of jobs the company performs, with strong imagery and short captions.',
        projects: [
          {
            category: 'Exterior Painting',
            title: 'Clean facade updates with durable finishes',
            description: 'For homes, storefronts and buildings that need a sharper and more protected exterior.',
            gradient: 'linear-gradient(135deg, #16324f 0%, #2f6690 100%)'
          },
          {
            category: 'Interior Renovation',
            title: 'Refreshed rooms with modern paint and repair work',
            description: 'Focused on walls, ceilings, trim and finishing details that improve the overall look.',
            gradient: 'linear-gradient(135deg, #6b705c 0%, #cb997e 100%)'
          },
          {
            category: 'Commercial Spaces',
            title: 'Professional presentation for customer-facing properties',
            description: 'A visual upgrade for businesses that need a clean, reliable and polished impression.',
            gradient: 'linear-gradient(135deg, #7f1d1d 0%, #d97706 100%)'
          }
        ]
      },
      completed: {
        kicker: 'Completed Works',
        title: 'Carousel for standout finished projects',
        text: 'This carousel is built to showcase larger completed jobs and help visitors browse finished work quickly.',
        previous: 'Previous',
        next: 'Next',
        slides: [
          {
            title: 'Full exterior repaint with trim detailing',
            location: 'Florida, USA',
            description: 'A complete residential exterior refresh with prep, repainting and refined final detailing.',
            gradient: 'linear-gradient(135deg, #0f172a 0%, #334155 45%, #f4a261 100%)'
          },
          {
            title: 'Kitchen and living room renovation finish',
            location: 'Texas, USA',
            description: 'Interior repainting and finish work designed to brighten the space and modernize the layout.',
            gradient: 'linear-gradient(135deg, #57443a 0%, #cb997e 50%, #f4efe7 100%)'
          },
          {
            title: 'Storefront upgrade and front facade repaint',
            location: 'New Jersey, USA',
            description: 'A customer-facing commercial update focused on durability, curb appeal and clean presentation.',
            gradient: 'linear-gradient(135deg, #451a03 0%, #b45309 45%, #fde68a 100%)'
          }
        ]
      },
      contact: {
        kicker: 'Contact',
        title: 'Call or message directly',
        text: 'The page closes with direct contact only, so potential clients can act immediately after viewing the portfolio.',
        phoneCta: 'Call Color Smart',
        messageCta: 'Send a message',
        cards: [
          { label: 'Phone', value: '+1 (201) 555-0148', href: 'tel:+12015550148' },
          { label: 'Email', value: 'contact@colorsmartpro.com', href: 'mailto:contact@colorsmartpro.com' },
          { label: 'Service Area', value: 'Serving clients in the U.S.', href: '#contact' }
        ]
      }
    },
    es: {
      brandSubtitle: 'Servicios de pintura, remodelacion y construccion',
      nav: {
        work: 'Portafolio',
        completed: 'Obras Terminadas',
        contact: 'Contacto'
      },
      hero: {
        kicker: 'Presentacion visual para clientes listos para llamar o enviar mensaje.',
        title: 'Pintura, remodelacion y construccion con enfoque en portafolio visual y contacto directo.',
        text: 'Color Smart esta pensada para mostrar trabajos terminados con claridad, generar confianza rapidamente y facilitar el contacto de clientes potenciales en Estados Unidos.',
        primaryCta: 'Llamar ahora',
        secondaryCta: 'Ver obras terminadas',
        highlights: [
          'Presentacion guiada por portafolio',
          'Contacto directo por telefono y mensaje',
          'Trabajos residenciales y comerciales'
        ]
      },
      work: {
        kicker: 'Portafolio',
        title: 'Categorias destacadas y visuales principales',
        text: 'Usa esta area para mostrar los principales tipos de trabajo de la empresa, con imagenes fuertes y textos cortos.',
        projects: [
          {
            category: 'Pintura Exterior',
            title: 'Actualizaciones de fachada con acabados duraderos',
            description: 'Para casas, locales y edificios que necesitan una presentacion externa mas fuerte y protegida.',
            gradient: 'linear-gradient(135deg, #16324f 0%, #2f6690 100%)'
          },
          {
            category: 'Renovacion Interior',
            title: 'Ambientes renovados con pintura moderna y reparaciones',
            description: 'Enfocado en paredes, techos, molduras y detalles de acabado que elevan el aspecto general.',
            gradient: 'linear-gradient(135deg, #6b705c 0%, #cb997e 100%)'
          },
          {
            category: 'Espacios Comerciales',
            title: 'Presentacion profesional para propiedades de atencion al cliente',
            description: 'Una mejora visual para negocios que necesitan una imagen limpia, confiable y bien terminada.',
            gradient: 'linear-gradient(135deg, #7f1d1d 0%, #d97706 100%)'
          }
        ]
      },
      completed: {
        kicker: 'Obras Terminadas',
        title: 'Carrusel para proyectos finalizados destacados',
        text: 'Este carrusel fue creado para mostrar trabajos grandes ya terminados y ayudar al visitante a recorrerlos rapidamente.',
        previous: 'Anterior',
        next: 'Siguiente',
        slides: [
          {
            title: 'Repintado exterior completo con detalles en molduras',
            location: 'Florida, EE. UU.',
            description: 'Una renovacion exterior residencial completa con preparacion, pintura y acabado final detallado.',
            gradient: 'linear-gradient(135deg, #0f172a 0%, #334155 45%, #f4a261 100%)'
          },
          {
            title: 'Acabado de renovacion en cocina y sala',
            location: 'Texas, EE. UU.',
            description: 'Pintura interior y acabados pensados para iluminar el ambiente y modernizar la distribucion.',
            gradient: 'linear-gradient(135deg, #57443a 0%, #cb997e 50%, #f4efe7 100%)'
          },
          {
            title: 'Mejora de local comercial y repintado de fachada',
            location: 'New Jersey, EE. UU.',
            description: 'Una actualizacion comercial enfocada en durabilidad, imagen externa y presentacion limpia.',
            gradient: 'linear-gradient(135deg, #451a03 0%, #b45309 45%, #fde68a 100%)'
          }
        ]
      },
      contact: {
        kicker: 'Contacto',
        title: 'Llama o envia un mensaje directamente',
        text: 'La pagina termina con contacto directo para que los clientes potenciales actuen en cuanto vean el portafolio.',
        phoneCta: 'Llamar a Color Smart',
        messageCta: 'Enviar mensaje',
        cards: [
          { label: 'Telefono', value: '+1 (201) 555-0148', href: 'tel:+12015550148' },
          { label: 'Correo', value: 'contact@colorsmartpro.com', href: 'mailto:contact@colorsmartpro.com' },
          { label: 'Zona de servicio', value: 'Atendiendo clientes en EE. UU.', href: '#contact' }
        ]
      }
    },
    pt: {
      brandSubtitle: 'Servicos de pintura, reformas e construcao',
      nav: {
        work: 'Portifolio',
        completed: 'Obras Concluidas',
        contact: 'Contato'
      },
      hero: {
        kicker: 'Apresentacao visual para clientes que querem ligar ou mandar mensagem.',
        title: 'Pintura, reformas e construcao com foco em portifolio visual e contato direto.',
        text: 'A Color Smart foi pensada para mostrar obras prontas com clareza, gerar confianca rapidamente e facilitar o contato de possiveis clientes nos Estados Unidos.',
        primaryCta: 'Ligar agora',
        secondaryCta: 'Ver obras concluidas',
        highlights: [
          'Apresentacao guiada por portifolio',
          'Contato direto por telefone e mensagem',
          'Servicos residenciais e comerciais'
        ]
      },
      work: {
        kicker: 'Portifolio',
        title: 'Categorias principais e visuais em destaque',
        text: 'Use esta area para mostrar os principais tipos de servico da empresa, com imagens fortes e textos curtos.',
        projects: [
          {
            category: 'Pintura Externa',
            title: 'Atualizacao de fachadas com acabamento duravel',
            description: 'Para casas, lojas e predios que precisam de uma apresentacao externa mais forte e protegida.',
            gradient: 'linear-gradient(135deg, #16324f 0%, #2f6690 100%)'
          },
          {
            category: 'Reforma Interna',
            title: 'Ambientes renovados com pintura moderna e reparos',
            description: 'Focado em paredes, tetos, acabamentos e detalhes que elevam o visual do espaco.',
            gradient: 'linear-gradient(135deg, #6b705c 0%, #cb997e 100%)'
          },
          {
            category: 'Espacos Comerciais',
            title: 'Apresentacao profissional para imoveis de atendimento ao publico',
            description: 'Uma melhoria visual para negocios que precisam de imagem limpa, confiavel e bem acabada.',
            gradient: 'linear-gradient(135deg, #7f1d1d 0%, #d97706 100%)'
          }
        ]
      },
      completed: {
        kicker: 'Obras Concluidas',
        title: 'Carrossel para projetos finalizados em destaque',
        text: 'Este carrossel foi criado para mostrar obras maiores ja concluidas e ajudar o visitante a navegar rapido pelos trabalhos prontos.',
        previous: 'Anterior',
        next: 'Proximo',
        slides: [
          {
            title: 'Repintura externa completa com detalhes em acabamento',
            location: 'Florida, EUA',
            description: 'Uma renovacao residencial externa completa com preparacao, pintura e acabamento final detalhado.',
            gradient: 'linear-gradient(135deg, #0f172a 0%, #334155 45%, #f4a261 100%)'
          },
          {
            title: 'Acabamento de reforma em cozinha e sala',
            location: 'Texas, EUA',
            description: 'Pintura interna e acabamento pensados para clarear o ambiente e modernizar o espaco.',
            gradient: 'linear-gradient(135deg, #57443a 0%, #cb997e 50%, #f4efe7 100%)'
          },
          {
            title: 'Melhoria de loja e repintura de fachada frontal',
            location: 'New Jersey, EUA',
            description: 'Uma atualizacao comercial focada em durabilidade, aparencia externa e apresentacao limpa.',
            gradient: 'linear-gradient(135deg, #451a03 0%, #b45309 45%, #fde68a 100%)'
          }
        ]
      },
      contact: {
        kicker: 'Contato',
        title: 'Ligue ou mande mensagem direto',
        text: 'A pagina termina com contato direto para que o potencial cliente aja assim que terminar de ver o portifolio.',
        phoneCta: 'Ligar para a Color Smart',
        messageCta: 'Mandar mensagem',
        cards: [
          { label: 'Telefone', value: '+1 (201) 555-0148', href: 'tel:+12015550148' },
          { label: 'E-mail', value: 'contact@colorsmartpro.com', href: 'mailto:contact@colorsmartpro.com' },
          { label: 'Area de atendimento', value: 'Atendendo clientes nos EUA', href: '#contact' }
        ]
      }
    }
  };

  ngOnInit(): void {
    this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  protected setLanguage(language: Language): void {
    this.currentLanguage = language;
    this.currentSlideIndex = 0;
    this.restartAutoplay();
  }

  protected previousSlide(): void {
    const slides = this.t.completed.slides.length;
    this.currentSlideIndex = (this.currentSlideIndex - 1 + slides) % slides;
    this.restartAutoplay();
  }

  protected nextSlide(): void {
    const slides = this.t.completed.slides.length;
    this.currentSlideIndex = (this.currentSlideIndex + 1) % slides;
    this.restartAutoplay();
  }

  protected goToSlide(index: number): void {
    this.currentSlideIndex = index;
    this.restartAutoplay();
  }

  protected get t(): Translation {
    return this.translations[this.currentLanguage];
  }

  protected get activeSlide(): CarouselSlide {
    return this.t.completed.slides[this.currentSlideIndex];
  }

  private startAutoplay(): void {
    this.stopAutoplay();
    this.autoplayId = setInterval(() => {
      const slides = this.t.completed.slides.length;
      this.currentSlideIndex = (this.currentSlideIndex + 1) % slides;
    }, 4500);
  }

  private stopAutoplay(): void {
    if (this.autoplayId !== null) {
      clearInterval(this.autoplayId);
      this.autoplayId = null;
    }
  }

  private restartAutoplay(): void {
    this.startAutoplay();
  }
}
