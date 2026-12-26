import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

interface BlessingData {
  name: string;
  message: string;
}

export function BlessingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<BlessingData>();
  const scriptUrl = "https://script.google.com/macros/s/AKfycbzulBZL5b0rcIzMF_4MCcY_4r6T2Vj9x8Al1DA38ZbxoV-oCJ6gPj0kcGAYttir_w5u9Q/exec";

  const onSubmit = async (data: BlessingData) => {
    setIsSubmitting(true);

    try {
      if (!scriptUrl) {
        throw new Error('Google Apps Script URL is not configured.');
      }

      const payload = new FormData();
      payload.append('sheet', 'WISH');
      payload.append('name', data.name);
      payload.append('message', data.message);

      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: payload,
      });

      toast.success('Your beautiful blessing has been shared!');
      reset();
    } catch (error) {
      console.error('Wishes submit failed:', error);
      toast.error('Could not send your wishes. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card card--note">
      <div className="field">
        <label htmlFor="wish-message">Your Wishes</label>
        <textarea
          id="wish-message"
          rows={5}
          className="ruled"
          placeholder="Share your blessings and advice for the couple..."
          aria-invalid={!!errors.message}
          {...register('message', { required: 'Please leave a message' })}
        />
        {errors.message && <p className="field__error" role="alert">{errors.message.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="wish-name">Your Name</label>
        <input id="wish-name" autoComplete="name" aria-invalid={!!errors.name} {...register('name', { required: 'Name is required' })} />
        {errors.name && <p className="field__error" role="alert">{errors.name.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting} className="btn btn--solid">
        {isSubmitting ? 'Sending Love...' : 'Send Blessing'}
      </button>
    </form>
  );
}
