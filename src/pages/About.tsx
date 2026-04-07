import { Link } from 'react-router';
import { Award, Users, Target, Heart, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function About() {
  const values = [
    {
      icon: Award,
      title: 'Excelencia',
      description: 'Nos comprometemos a entregar resultados de la más alta calidad en cada proyecto.'
    },
    {
      icon: Users,
      title: 'Colaboración',
      description: 'Trabajamos en estrecha colaboración con nuestros clientes como verdaderos socios estratégicos.'
    },
    {
      icon: Target,
      title: 'Resultados',
      description: 'Nos enfocamos en generar impacto real y medible en tu empresa.'
    },
    {
      icon: Heart,
      title: 'Integridad',
      description: 'Actuamos con honestidad y transparencia en todas nuestras relaciones.'
    }
  ];

  const team = [
    {
      name: 'María González',
      role: 'Directora General',
      experience: 'MBA - 20 años de experiencia'
    },
    {
      name: 'Carlos Mendoza',
      role: 'Director de Estrategia',
      experience: 'Economista - 15 años de experiencia'
    },
    {
      name: 'Ana Rodríguez',
      role: 'Directora de RRHH',
      experience: 'Psicóloga Organizacional - 12 años'
    },
    {
      name: 'Roberto Silva',
      role: 'Director de Tecnología',
      experience: 'Ingeniero - 18 años de experiencia'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-linear-to-br from-primary/70 to-primary/90 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Sobre Nosotros
            </h1>
            <p className="text-xl text-blue-100">
              Somos una firma de consultoría con más de 15 años transformando empresas en Perú.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Nuestra Misión
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Ayudar a las empresas peruanas a alcanzar su máximo potencial a través de
                soluciones estratégicas innovadoras y un acompañamiento profesional de excelencia.
              </p>
              <p className="text-lg text-gray-600">
                Creemos que cada empresa tiene el potencial de crecer y destacarse en su industria.
                Nuestro compromiso es desbloquear ese potencial mediante consultoría especializada
                y soluciones a medida.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Nuestra Visión
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Ser la firma de consultoría líder en Perú, reconocida por nuestra capacidad de
                generar transformaciones significativas y sostenibles en las organizaciones.
              </p>
              <p className="text-lg text-gray-600">
                Aspiramos a ser el socio estratégico preferido de las empresas que buscan
                crecimiento, innovación y excelencia operacional en el mercado peruano.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los principios que guían nuestro trabajo y relaciones con clientes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Nuestro Equipo
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Profesionales altamente calificados con experiencia comprobada en el mercado peruano.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <Card key={member.name} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="bg-linear-to-br from-primary/10 to-primary/20 aspect-square rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-4xl font-bold text-primary">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary mb-2">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.experience}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-linear-to-br from-primary/70 to-primary/90 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '500+', label: 'Clientes Atendidos' },
              { value: '15+', label: 'Años en el Mercado' },
              { value: '50+', label: 'Consultores Expertos' },
              { value: '98%', label: 'Satisfacción del Cliente' }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ¿Quieres Conocer Más Sobre Nosotros?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Agenda una reunión con nuestro equipo y descubre cómo podemos ayudarte.
          </p>
          <Link to="/contacto">
            <Button size="lg" className="bg-primary hover:bg-primary/80 text-white">
              Contáctanos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
