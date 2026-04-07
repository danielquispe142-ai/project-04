import { Link } from 'react-router';
import { ArrowRight, TrendingUp, Users, Target, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export function Home() {
  const features = [
    {
      icon: TrendingUp,
      title: 'Crecimiento Estratégico',
      description: 'Desarrollamos estrategias personalizadas para impulsar el crecimiento sostenible de tu empresa.'
    },
    {
      icon: Users,
      title: 'Gestión de Talento',
      description: 'Optimizamos tus recursos humanos para maximizar la productividad y el compromiso.'
    },
    {
      icon: Target,
      title: 'Optimización de Procesos',
      description: 'Mejoramos tus operaciones para aumentar la eficiencia y reducir costos.'
    }
  ];

  const stats = [
    { value: '500+', label: 'Clientes Satisfechos' },
    { value: '15+', label: 'Años de Experiencia' },
    { value: '98%', label: 'Tasa de Éxito' },
    { value: '50+', label: 'Proyectos Activos' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-primary/70 to-primary/90 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
              Impulsa tu Empresa al Siguiente Nivel
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Soluciones de consultoría empresarial diseñadas para el mercado peruano.
              Transformamos desafíos en oportunidades de crecimiento.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contacto">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-200 w-full sm:w-auto">
                  Agenda una Consulta
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/servicios">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-primary/90 w-full sm:w-auto">
                  Ver Servicios
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Nuestras Soluciones
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ofrecemos servicios integrales de consultoría adaptados a las necesidades específicas de tu negocio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary " />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                ¿Por Qué Elegirnos?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Somos líderes en consultoría empresarial en Perú, con un enfoque personalizado
                y resultados comprobados.
              </p>

              <ul className="space-y-4">
                {[
                  'Experiencia comprobada en el mercado peruano',
                  'Equipo de consultores certificados y especializados',
                  'Metodologías innovadoras y efectivas',
                  'Enfoque personalizado para cada cliente',
                  'Soporte continuo y seguimiento de resultados'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="aspect-square bg-linear-to-br from-primary/10 to-primary/20 rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl font-bold text-primary mb-4">15+</div>
                  <p className="text-xl text-gray-700">Años transformando empresas peruanas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            ¿Listo para Transformar tu Empresa?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Agenda una consulta gratuita y descubre cómo podemos ayudarte a alcanzar tus objetivos.
          </p>
          <Link to="/contacto">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-200">
              Contáctanos Ahora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
