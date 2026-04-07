import { Link } from 'react-router';
import { TrendingUp, Users, Target, BarChart3, FileText, Lightbulb, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function Services() {
  const services = [
    {
      icon: TrendingUp,
      title: 'Consultoría Estratégica',
      description: 'Desarrollamos planes estratégicos personalizados que impulsan el crecimiento sostenible de tu empresa.',
      features: [
        'Análisis de mercado y competencia',
        'Planificación estratégica a largo plazo',
        'Definición de objetivos y KPIs',
        'Roadmap de implementación'
      ]
    },
    {
      icon: Users,
      title: 'Gestión del Talento Humano',
      description: 'Optimizamos la gestión de recursos humanos para maximizar el potencial de tu equipo.',
      features: [
        'Reclutamiento y selección especializada',
        'Evaluación de desempeño',
        'Programas de capacitación',
        'Cultura organizacional'
      ]
    },
    {
      icon: Target,
      title: 'Optimización de Procesos',
      description: 'Mejoramos tus operaciones empresariales para aumentar la eficiencia y reducir costos.',
      features: [
        'Mapeo y análisis de procesos',
        'Identificación de cuellos de botella',
        'Implementación de mejoras',
        'Automatización de procesos'
      ]
    },
    {
      icon: BarChart3,
      title: 'Análisis Financiero',
      description: 'Proporcionamos análisis financiero profundo para tomar decisiones informadas.',
      features: [
        'Análisis de estados financieros',
        'Proyecciones y presupuestos',
        'Indicadores de rentabilidad',
        'Estructura de costos'
      ]
    },
    {
      icon: FileText,
      title: 'Gestión de Proyectos',
      description: 'Administramos proyectos complejos garantizando el cumplimiento de plazos y objetivos.',
      features: [
        'Metodologías ágiles',
        'Gestión de riesgos',
        'Control de calidad',
        'Seguimiento y reportes'
      ]
    },
    {
      icon: Lightbulb,
      title: 'Transformación Digital',
      description: 'Guiamos tu empresa en el proceso de digitalización para mantenerte competitivo.',
      features: [
        'Diagnóstico digital',
        'Selección de tecnologías',
        'Gestión del cambio',
        'Capacitación digital'
      ]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-linear-to-br from-primary/70 to-primary/90 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Nuestros Servicios
            </h1>
            <p className="text-xl text-blue-100">
              Ofrecemos soluciones integrales de consultoría empresarial adaptadas a las necesidades específicas del mercado peruano.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="border-2 hover:border-primary transition-colors">
                <CardHeader>
                  <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                        <div className="bg-primary w-1.5 h-1.5 rounded-full mt-2 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Nuestro Proceso de Trabajo
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Seguimos una metodología probada que garantiza resultados efectivos y medibles.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Diagnóstico', description: 'Analizamos tu situación actual y necesidades específicas' },
              { step: '02', title: 'Planificación', description: 'Diseñamos una estrategia personalizada para tu empresa' },
              { step: '03', title: 'Implementación', description: 'Ejecutamos las soluciones con tu equipo' },
              { step: '04', title: 'Seguimiento', description: 'Monitoreamos resultados y optimizamos continuamente' }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-linear-to-r from-primary/70 to-primary/90 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              ¿Necesitas Asesoramiento Personalizado?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Nuestro equipo de expertos está listo para ayudarte a encontrar la solución perfecta para tu empresa.
            </p>
            <Link to="/contacto">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-200">
                Solicita una Consulta Gratuita
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
