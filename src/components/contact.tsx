'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import { sendEmail } from '@/actions/send-email';
import { Button } from '@/components/button';
import { Section } from '@/components/section';
import { contactEmail } from '@/lib/data';
import { formSchema, TFormSchema } from '@/lib/form-schema';
import { cn } from '@/lib/utils';

const fieldClass =
  'mt-1.5 block w-full rounded-md border border-input bg-card px-3 py-2.5 text-[15px] placeholder:text-muted-foreground/80 focus-visible:border-ring';

export const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TFormSchema>({ resolver: zodResolver(formSchema) });

  const onSubmit = async (values: TFormSchema) => {
    const { data, error } = await sendEmail(values);

    if (error) {
      toast.error(error);
      return;
    }

    toast.success(data);
    reset();
  };

  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[62ch]">
        Hiring for a remote role, or need a Laravel and React developer for a
        project? Send a message and I&apos;ll reply within 24 hours. You can
        also email{' '}
        <a href={`mailto:${contactEmail}`} className="text-link font-medium">
          {contactEmail}
        </a>
        .
      </p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-8 grid max-w-xl gap-5"
      >
        <div>
          <label htmlFor="email" className="text-[15px] font-medium">
            Your email
          </label>
          <input
            type="email"
            id="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
            className={cn(fieldClass, errors.email && 'border-destructive')}
          />
          {errors.email?.message && (
            <p id="email-error" className="text-destructive mt-1 text-sm">
              {errors.email.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="message" className="text-[15px] font-medium">
            Message
          </label>
          <textarea
            id="message"
            rows={7}
            placeholder="What are you building, and where do you need help?"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            {...register('message')}
            className={cn(
              fieldClass,
              'resize-y',
              errors.message && 'border-destructive'
            )}
          />
          {errors.message?.message && (
            <p id="message-error" className="text-destructive mt-1 text-sm">
              {errors.message.message}
            </p>
          )}
        </div>
        <div>
          <Button size="lg" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending…' : 'Send message'}
          </Button>
        </div>
      </form>
    </Section>
  );
};
