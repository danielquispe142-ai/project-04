import { Link } from 'react-router';
import { FileText, BookOpen, TrendingUp, Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

export function Resources() {
  const articles = [
    {
      category: 'Estrategia',
      title: 'Claves para el Crecimiento Empresarial en 2026',
      excerpt: 'Descubre las tendencias y estrategias que están transformando el panorama empresarial peruano.',
      date: '20 Mar 2026',
      readTime: '5 min'
    },
    {
      category: 'Gestión',
      title: 'Optimización de Procesos: Guía Práctica',
      excerpt: 'Aprende cómo identificar y eliminar ineficiencias en tus operaciones diarias.',
      date: '15 Mar 2026',
      readTime: '7 min'
    },
    {
      category: 'Talento',
      title: 'Retención de Talento en la Era Digital',
      excerpt: 'Estrategias efectivas para mantener a tus mejores empleados comprometidos y motivados.',
      date: '10 Mar 2026',
      readTime: '6 min'
    },
    {
      category: 'Finanzas',
      title: 'Análisis Financiero para No Financieros',
      excerpt: 'Entiende los indicadores clave que todo empresario debe conocer para tomar mejores decisiones.',
      date: '5 Mar 2026',
      readTime: '8 min'
    },
    {
      category: 'Transformación',
      title: 'Digitalización: Por Dónde Empezar',
      excerpt: 'Una guía paso a paso para iniciar la transformación digital de tu empresa.',
      date: '1 Mar 2026',
      readTime: '10 min'
    },
    {
      category: 'Liderazgo',
      title: 'Desarrollo de Líderes en tu Organización',
      excerpt: 'Cómo identificar y desarrollar el potencial de liderazgo en tu equipo.',
      date: '25 Feb 2026',
      readTime: '6 min'
    }
  ];

  const guides = [
    {
      icon: FileText,
      title: 'Guía de Planificación Estratégica',
      description: 'Descarga nuestra guía completa para desarrollar un plan estratégico efectivo.'
    },
    {
      icon: BookOpen,
      title: 'E-book: Transformación Digital',
      description: 'Todo lo que necesitas saber sobre la digitalización empresarial en Perú.'
    },
    {
      icon: TrendingUp,
      title: 'Checklist de Optimización',
      description: 'Una lista verificable para identificar oportunidades de mejora en tu empresa.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-linear-to-br from-primary/70 to-primary/90 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Recursos y Conocimiento
            </h1>
            <p className="text-xl text-blue-100">
              Artículos, guías y recursos gratuitos para impulsar el crecimiento de tu empresa.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card className="border-2 border-primary shadow-xl">
            <CardContent className="p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <Badge className="mb-4 bg-primary">Destacado</Badge>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    El Futuro de la Consultoría Empresarial en Perú
                  </h2>
                  <p className="text-lg text-gray-600 mb-6">
                    Exploramos las tendencias emergentes y cómo están cambiando la forma en que
                    las empresas peruanas abordan sus desafíos estratégicos.
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      24 Mar 2026
                    </div>
                    <div>12 min de lectura</div>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90">
                    Leer Artículo
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className="bg-linear-to-br from-blue-100 to-blue-200 aspect-video rounded-xl flex items-center justify-center">
                  <FileText className="h-24 w-24 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Artículos Recientes
            </h2>
            <p className="text-lg text-gray-600">
              Mantente actualizado con las últimas tendencias y mejores prácticas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Card key={article.title} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <Badge className="w-fit mb-3 bg-primary text-primary-foreground hover:bg-primary/90">
                    {article.category}
                  </Badge>
                  <CardTitle className="text-xl">{article.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {article.date}
                    </div>
                    <div>{article.readTime}</div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Leer Más
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Downloadable Guides */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Guías Descargables
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Recursos prácticos y accionables para implementar en tu empresa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {guides.map((guide) => (
              <Card key={guide.title} className="border-2 hover:border-primary transition-colors">
                <CardContent className="p-6">
                  <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                    <guide.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{guide.title}</h3>
                  <p className="text-gray-600 mb-6">{guide.description}</p>
                  <Button variant="outline" className="w-full">
                    Descargar Gratis
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-linear-to-r from-primary/70 to-primary/90 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Suscríbete a Nuestro Newsletter
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Recibe contenido exclusivo, tendencias del mercado y consejos prácticos directamente en tu correo.
          </p>
          <Link to="/contacto">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-200">
              Suscribirme Ahora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
