import * as z from 'zod'

export const MailFromSchema = z.object({
  email: z
    .email()
    .meta({
      description:
        'The email address from which messages are sent. This address should be a verified sender in your Twilio SendGrid account. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
    }),
  name: z
    .string()
    .meta({
      description: 'A name or title associated with the email address such as "Support" or "Alex".',
    })
    .exactOptional(),
})

export type MailFromSchema = z.infer<typeof MailFromSchema>

export const MailToSchema = z.object({
  email: z
    .email()
    .meta({
      description:
        'An email address to which a message is sent. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
    }),
  name: z
    .string()
    .meta({ description: 'A name or title associated with the email address such as "Alex".' })
    .exactOptional(),
})

export type MailToSchema = z.infer<typeof MailToSchema>

export const MailBatchResponseSchema = z
  .object({ batch_id: z.string().meta({ description: 'A mail batch ID.' }).exactOptional() })
  .meta({ examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }] })

export type MailBatchResponseSchema = z.infer<typeof MailBatchResponseSchema>

export const ErrorResponseSchema = z
  .object({
    errors: z
      .array(
        z.object({
          message: z.string().meta({ description: 'An error message.' }).exactOptional(),
          field: z
            .string()
            .nullable()
            .meta({
              description:
                'When applicable, this property value will be the field that generated the error.',
            })
            .exactOptional(),
          help: z
            .object({})
            .meta({
              description:
                'When applicable, this property value will be helper text or a link to documentation to help you troubleshoot the error.',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'When applicable, this property value will be an error ID.' })
      .exactOptional(),
  })
  .meta({ examples: [{ errors: [{ field: 'field_name', message: 'error message' }] }] })

export type ErrorResponseSchema = z.infer<typeof ErrorResponseSchema>

export const ContentEncodingSchema = z.literal('gzip')

export type ContentEncodingSchema = z.infer<typeof ContentEncodingSchema>

export const DispositionSchema = z.enum(['inline', 'attachment'])

export type DispositionSchema = z.infer<typeof DispositionSchema>
