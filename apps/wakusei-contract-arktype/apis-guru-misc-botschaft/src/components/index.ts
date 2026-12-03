import { type } from 'arktype'

export const ConfigSchema = type({ providers: type({}), topics: 'unknown[]' })

export type ConfigSchema = typeof ConfigSchema.infer

export const DiscordMessageRequestSchema = type({
  'base64_message?': 'string',
  channel: 'string',
  'message?': 'string',
})

export type DiscordMessageRequestSchema = typeof DiscordMessageRequestSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const SlackMessageRequestSchema = type({
  'base64_message?': 'string',
  channel: 'string',
  'message?': 'string',
})

export type SlackMessageRequestSchema = typeof SlackMessageRequestSchema.infer

export const SnsMessageRequestSchema = type({ 'base64_message?': 'string', 'message?': 'string' })

export type SnsMessageRequestSchema = typeof SnsMessageRequestSchema.infer

export const TwilioMessageRequestSchema = type({
  'base64_message?': 'string',
  'message?': 'string',
  to: 'string',
})

export type TwilioMessageRequestSchema = typeof TwilioMessageRequestSchema.infer
