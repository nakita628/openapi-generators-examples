import { type } from 'arktype'

export const MessageSchema = type({
  content: 'string',
  from: 'string',
  to: type('string[]').describe('Destination Number'),
}).describe('')

export type MessageSchema = typeof MessageSchema.infer

export const BulkSMSRequestSchema = type({
  messages: type(MessageSchema).array().describe('Sendbatch message body'),
}).describe('Bulk SMS Request')

export type BulkSMSRequestSchema = typeof BulkSMSRequestSchema.infer

export const SendSMSRequestSchema = type({
  content: type('string').describe('Message Content'),
  from: type('string').describe('Sender ID / Number'),
  to: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Destination Mobile Number'),
}).describe('Send SMS Request')

export type SendSMSRequestSchema = typeof SendSMSRequestSchema.infer
