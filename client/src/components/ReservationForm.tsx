import { useState } from 'react';
import { toast } from 'sonner';
import { Loader2, CheckCircle } from 'lucide-react';

interface FormData {
  fullName: string;
  whatsappNumber: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

const services = [
  'Classic Gel Manicure',
  'Nail Art Design',
  'Gel Extensions',
  'Express Refresh',
  'Pedicure Service',
  'Bridal Package',
];

const timeSlots = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
];

export default function ReservationForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    whatsappNumber: '',
    service: '',
    date: '',
    time: '',
    notes: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.fullName.trim()) {
      toast.error('Please enter your full name');
      return false;
    }
    if (!formData.whatsappNumber.trim()) {
      toast.error('Please enter your WhatsApp number');
      return false;
    }
    if (!formData.service) {
      toast.error('Please select a service');
      return false;
    }
    if (!formData.date) {
      toast.error('Please select a date');
      return false;
    }
    if (!formData.time) {
      toast.error('Please select a time');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Format the message for WhatsApp
      const message = `*Reservation Request - Glam Nail Bar*

Name: ${formData.fullName}
Service: ${formData.service}
Date: ${formData.date}
Time: ${formData.time}
${formData.notes ? `Notes: ${formData.notes}` : ''}

Please confirm this reservation.`;

      // Encode the message for WhatsApp URL
      const encodedMessage = encodeURIComponent(message);

      // WhatsApp Business Number (replace with actual number)
      const whatsappNumber = '62812000000'; // This should be the business WhatsApp number
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

      // Open WhatsApp in new tab
      window.open(whatsappURL, '_blank');

      // Show success message
      setIsSuccess(true);
      toast.success('Redirecting to WhatsApp...');

      // Reset form after 2 seconds
      setTimeout(() => {
        setFormData({
          fullName: '',
          whatsappNumber: '',
          service: '',
          date: '',
          time: '',
          notes: '',
        });
        setIsSuccess(false);
      }, 2000);
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="reservation" className="py-16 md:py-24 bg-muted/5">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">
              Book Your Appointment
            </p>
            <h2 className="text-elegant text-4xl md:text-5xl font-bold text-foreground mb-6">
              Take a Moment for Yourself
            </h2>
            <p className="text-lg text-foreground/70">
              Appointments are intentionally limited to ensure every guest receives our full attention, exceptional care, and an uncompromising level of comfort.
            </p>
          </div>

          {/* Form */}
          <div className="card-elegant">
            {isSuccess && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="font-semibold text-green-900">Reservation submitted!</p>
                  <p className="text-sm text-green-700">Check your WhatsApp for confirmation.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-foreground mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>

              {/* WhatsApp Number */}
              <div>
                <label htmlFor="whatsappNumber" className="block text-sm font-semibold text-foreground mb-2">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  id="whatsappNumber"
                  name="whatsappNumber"
                  value={formData.whatsappNumber}
                  onChange={handleInputChange}
                  placeholder="+62 812 0000 0000"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>

              {/* Service Selection */}
              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-foreground mb-2">
                  Select Service
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                >
                  <option value="">Choose a service...</option>
                  {services.map(service => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date and Time */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-foreground mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="time" className="block text-sm font-semibold text-foreground mb-2">
                    Preferred Time
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  >
                    <option value="">Choose a time...</option>
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="notes" className="block text-sm font-semibold text-foreground mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Any special requests or design ideas?"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary py-3 rounded-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Send Reservation to WhatsApp'
                )}
              </button>

              {/* Alternative Contact */}
              <div className="pt-4 text-center border-t border-border">
                <p className="text-sm text-foreground/60 mb-2">
                  Or contact us directly on WhatsApp:
                </p>
                <a
                  href="https://wa.me/62812000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 font-semibold transition-colors"
                >
                  +62 812 0000 0000
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
