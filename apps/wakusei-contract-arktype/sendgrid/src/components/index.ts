import { type } from 'arktype'

export const MailFromSchema = type({
  email: type('string.email').describe(
    'The email address from which messages are sent. This address should be a verified sender in your Twilio SendGrid account. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
  ),
  'name?': type('string').describe(
    'A name or title associated with the email address such as "Support" or "Alex".',
  ),
})

export type MailFromSchema = typeof MailFromSchema.infer

export const MailToSchema = type({
  email: type('string.email').describe(
    'An email address to which a message is sent. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
  ),
  'name?': type('string').describe(
    'A name or title associated with the email address such as "Alex".',
  ),
})

export type MailToSchema = typeof MailToSchema.infer

export const MailBatchResponseSchema = type({
  'batch_id?': type('string').describe('A mail batch ID.'),
})

export type MailBatchResponseSchema = typeof MailBatchResponseSchema.infer

export const ErrorResponseSchema = type({
  'errors?': type(
    type({
      'message?': type('string').describe('An error message.'),
      'field?': type('string | null').describe(
        'When applicable, this property value will be the field that generated the error.',
      ),
      'help?': type({}).describe(
        'When applicable, this property value will be helper text or a link to documentation to help you troubleshoot the error.',
      ),
    }),
  ).array(),
  'id?': type('string').describe('When applicable, this property value will be an error ID.'),
})

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const ContentEncodingSchema = type("'gzip'")

export type ContentEncodingSchema = typeof ContentEncodingSchema.infer

export const DispositionSchema = type("'inline' | 'attachment'")

export type DispositionSchema = typeof DispositionSchema.infer
