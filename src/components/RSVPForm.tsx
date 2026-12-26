import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface RSVPFormData {
  name: string;
  phone: string;
  guests: string;
  attendance: 'yes' | 'no';
  dietaryRestrictions: string;
}

export function RSVPForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<RSVPFormData>();
  const scriptUrl = "https://script.google.com/macros/s/AKfycbzulBZL5b0rcIzMF_4MCcY_4r6T2Vj9x8Al1DA38ZbxoV-oCJ6gPj0kcGAYttir_w5u9Q/exec";

  const onSubmit = async (data: RSVPFormData) => {
    setIsSubmitting(true);

    try {
      if (!scriptUrl) {
        throw new Error('Google Apps Script URL is not configured.');
      }

      const payload = new FormData();
      payload.append('sheet', 'RSVP');
      payload.append('name', data.name);
      payload.append('phone', data.phone);
      payload.append('guests', data.guests);
      payload.append('attendance', data.attendance);
      payload.append('dietaryRestrictions', data.dietaryRestrictions || '');

      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: payload,
      });

      toast.success('Thank you! Your RSVP has been received.');
      reset();
    } catch (error) {
      console.error('RSVP submit failed:', error);
      toast.error('Could not send RSVP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card">
      <i className="filigree card__tl" />
      <i className="filigree card__br" />

      <div className="field">
        <label htmlFor="rsvp-name">Full Name *</label>
        <input id="rsvp-name" autoComplete="name" aria-invalid={!!errors.name} {...register('name', { required: 'Name is required' })} />
        {errors.name && <p className="field__error" role="alert">{errors.name.message}</p>}
      </div>

      <div className="field-pair">
        <div className="field">
          <label htmlFor="rsvp-phone">Phone Number *</label>
          <input
            id="rsvp-phone"
            type="tel"
            autoComplete="tel"
            placeholder="0771234567"
            aria-invalid={!!errors.phone}
            {...register('phone', {
              required: 'Phone number is required',
              pattern: { value: /^\+?[0-9\s-]{9,15}$/, message: 'Invalid phone number' },
            })}
          />
          {errors.phone && <p className="field__error" role="alert">{errors.phone.message}</p>}
        </div>

        <div className="field">
          <label htmlFor="rsvp-guests">Number of Guests *</label>
          <select id="rsvp-guests" aria-invalid={!!errors.guests} {...register('guests', { required: 'Please select number of guests' })}>
            <option value="">Select...</option>
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5+">5+ Guests</option>
          </select>
          {errors.guests && <p className="field__error" role="alert">{errors.guests.message}</p>}
        </div>
      </div>

      <fieldset className="field">
        <legend>Will you be attending? *</legend>
        <div className="choices">
          <label>
            <input type="radio" value="yes" {...register('attendance', { required: 'Please select an option' })} />
            <span>Joyfully Accept</span>
          </label>
          <label>
            <input type="radio" value="no" {...register('attendance', { required: 'Please select an option' })} />
            <span>Regretfully Decline</span>
          </label>
        </div>
        {errors.attendance && <p className="field__error" role="alert">{errors.attendance.message}</p>}
      </fieldset>

      <div className="field">
        <label htmlFor="rsvp-diet">Dietary Restrictions or Special Requests</label>
        <textarea id="rsvp-diet" rows={2} {...register('dietaryRestrictions')} />
      </div>

      <button type="submit" disabled={isSubmitting} className="btn btn--solid">
        {isSubmitting ? 'Sending...' : 'Send RSVP'}
      </button>
    </form>
  );
}
