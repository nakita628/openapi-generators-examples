import * as v from 'valibot'

export const MailFromSchema = v.object({
  email: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description(
      'The email address from which messages are sent. This address should be a verified sender in your Twilio SendGrid account. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A name or title associated with the email address such as "Support" or "Alex".',
      ),
    ),
  ),
})

export type MailFromSchema = v.InferOutput<typeof MailFromSchema>

export const MailToSchema = v.object({
  email: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description(
      'An email address to which a message is sent. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('A name or title associated with the email address such as "Alex".'),
    ),
  ),
})

export type MailToSchema = v.InferOutput<typeof MailToSchema>

export const MailBatchResponseSchema = v.pipe(
  v.partial(v.object({ batch_id: v.pipe(v.string(), v.description('A mail batch ID.')) })),
  v.metadata({ examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }] }),
)

export type MailBatchResponseSchema = v.InferOutput<typeof MailBatchResponseSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.array(
        v.partial(
          v.object({
            message: v.pipe(v.string(), v.description('An error message.')),
            field: v.pipe(
              v.nullable(v.string()),
              v.description(
                'When applicable, this property value will be the field that generated the error.',
              ),
            ),
            help: v.pipe(
              v.object({}),
              v.description(
                'When applicable, this property value will be helper text or a link to documentation to help you troubleshoot the error.',
              ),
            ),
          }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('When applicable, this property value will be an error ID.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ errors: [{ field: 'field_name', message: 'error message' }] }] }),
)

export type ErrorResponseSchema = v.InferOutput<typeof ErrorResponseSchema>

export const ContentEncodingSchema = v.literal('gzip')

export type ContentEncodingSchema = v.InferOutput<typeof ContentEncodingSchema>

export const DispositionSchema = v.picklist(['inline', 'attachment'])

export type DispositionSchema = v.InferOutput<typeof DispositionSchema>
