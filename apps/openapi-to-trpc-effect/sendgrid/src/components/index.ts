import { Schema } from 'effect'

export const MailFromSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description:
      'The email address from which messages are sent. This address should be a verified sender in your Twilio SendGrid account. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A name or title associated with the email address such as "Support" or "Alex".',
    }),
  ),
})

export type MailFromSchema = Schema.Schema.Type<typeof MailFromSchema>

export const MailToSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description:
      'An email address to which a message is sent. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A name or title associated with the email address such as "Alex".',
    }),
  ),
})

export type MailToSchema = Schema.Schema.Type<typeof MailToSchema>

export const MailBatchResponseSchema = Schema.Struct({
  batch_id: Schema.optionalKey(Schema.String.annotate({ description: 'A mail batch ID.' })),
}).annotate({ jsonSchemaExamples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }] })

export type MailBatchResponseSchema = Schema.Schema.Type<typeof MailBatchResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        message: Schema.optionalKey(Schema.String.annotate({ description: 'An error message.' })),
        field: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'When applicable, this property value will be the field that generated the error.',
          }),
        ),
        help: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'When applicable, this property value will be helper text or a link to documentation to help you troubleshoot the error.',
          }),
        ),
      }),
    ),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When applicable, this property value will be an error ID.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [{ errors: [{ field: 'field_name', message: 'error message' }] }],
})

export type ErrorResponseSchema = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ContentEncodingSchema = Schema.Literal('gzip')

export type ContentEncodingSchema = Schema.Schema.Type<typeof ContentEncodingSchema>

export const DispositionSchema = Schema.Literals(['inline', 'attachment'])

export type DispositionSchema = Schema.Schema.Type<typeof DispositionSchema>
