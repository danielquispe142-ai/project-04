import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Card, CardContent } from '../components/ui/card';
import { toast } from 'sonner';
import { sendEmail } from "@/services/email-sevice";

const ownerEmail = 'danielquispe.142@gmail.com'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await sendEmail({
        to: ownerEmail,
        subject: `Hola, ${formData.name} te ha contactado desde ConsultPro Perú`,
        html: `
        <div style="background-color: #f8fafc; padding: 40px 20px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
            
            <div style="background-color: #2563eb; padding: 20px; text-align: center;">
              <h2 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 600; letter-spacing: 0.025em;">
                Nuevo Mensaje de Contacto
              </h2>
            </div>

            <div style="padding: 32px;">
              <div style="margin-bottom: 24px;">
                <p style="font-size: 14px; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 8px; letter-spacing: 0.05em;">
                  Mensaje del Cliente:
                </p>
                <div style="background-color: #f1f5f9; padding: 16px; border-left: 4px solid #2563eb; border-radius: 4px; font-style: italic; color: #334155; line-height: 1.6;">
                  "${formData.message}"
                </div>
              </div>

              <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0;">

              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-size: 14px; width: 100px;"><strong>Nombre:</strong></td>
                  <td style="padding: 8px 0; color: #0f172a; font-size: 15px;">${formData.name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-size: 14px;"><strong>Email:</strong></td>
                  <td style="padding: 8px 0; color: #2563eb; font-size: 15px;"><a href="mailto:${formData.email}" style="color: #2563eb; text-decoration: none;">${formData.email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-size: 14px;"><strong>Teléfono:</strong></td>
                  <td style="padding: 8px 0; color: #0f172a; font-size: 15px;">${formData.phone || 'No proporcionado'}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #64748b; font-size: 14px;"><strong>Empresa:</strong></td>
                  <td style="padding: 8px 0; color: #0f172a; font-size: 15px;">${formData.company || 'N/A'}</td>
                </tr>
              </table>
            </div>

            <div style="background-color: #f8fafc; padding: 16px; text-align: center; border-top: 1px solid #e2e8f0;">
              <p style="font-size: 12px; color: #94a3b8; margin: 0;">
                Este correo fue generado automáticamente por el sistema de contacto de tu Landing Page.
              </p>
            </div>
          </div>
        </div>`});

      toast.success('Mensaje enviado exitosamente. Nos pondremos en contacto contigo pronto.');
    } catch (error) {
      toast.error('Error al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.');
    } finally {
      setIsSubmitting(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
      });
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'info@consultpro.pe',
      link: 'mailto:info@consultpro.pe'
    },
    {
      icon: Phone,
      title: 'Teléfono',
      content: '+51 999 999 999',
      link: 'tel:+51999999999'
    },
    {
      icon: MapPin,
      title: 'Dirección',
      content: 'Av. Javier Prado Este 123, San Isidro, Lima',
      link: null
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-linear-to-br from-primary/70 to-primary/90 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Contáctanos
            </h1>
            <p className="text-xl text-blue-100">
              Estamos listos para ayudarte a transformar tu empresa. Completa el formulario y nos pondremos en contacto contigo pronto.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Información de Contacto
                </h2>
                <p className="text-gray-600 mb-8">
                  Puedes contactarnos a través de cualquiera de estos medios.
                  Estamos disponibles de lunes a viernes de 9:00 AM a 6:00 PM.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <Card key={item.title} className="border-0 shadow-md">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
                          <item.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                          {item.link ? (
                            <a
                              href={item.link}
                              className="text-gray-600 hover:text-primary transition-colors"
                            >
                              {item.content}
                            </a>
                          ) : (
                            <p className="text-gray-600">{item.content}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-0 shadow-md bg-primary/70 text-white">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Horario de Atención</h3>
                  <p className="text-primary-100">Lunes a Viernes</p>
                  <p className="text-primary-100">9:00 AM - 6:00 PM</p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-xl">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Envíanos un Mensaje
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre Completo *</Label>
                        <Input
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Juan Pérez"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Correo Electrónico *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="juan@ejemplo.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Teléfono *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+51 999 999 999"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Empresa</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Nombre de tu empresa"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Mensaje *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Cuéntanos sobre tu proyecto o necesidad..."
                        rows={6}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/80"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        'Enviando...'
                      ) : (
                        <>
                          Enviar Mensaje
                          <Send className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>

                    <p className="text-sm text-gray-500 text-center">
                      Al enviar este formulario, aceptas que procesemos tus datos para contactarte.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-linear-to-br from-blue-100 to-blue-200 aspect-video rounded-xl flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
              <p className="text-lg text-gray-700">Encuéntranos en San Isidro, Lima</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
