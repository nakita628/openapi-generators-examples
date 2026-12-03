import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateMessageResponseSchema,
  CurrencySchema,
  DeleteMessageResponseSchema,
  GetMessageResponseSchema,
  GetMessagesResponseSchema,
  UpdateMessageResponseSchema,
} from './components'

export const contract = {
  getSmsMessages: oc
    .route({
      method: 'GET',
      path: '/sms/messages',
      tags: ['Messages'],
      summary: 'List Messages',
      description: 'List Messages',
      successDescription: 'Messages',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetMessagesResponseSchema),
  postSmsMessages: oc
    .route({
      method: 'POST',
      path: '/sms/messages',
      tags: ['Messages'],
      summary: 'Create Message',
      description: 'Create Message',
      successStatus: 201,
      successDescription: 'Messages',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        body: z
          .string()
          .max(1600)
          .meta({ description: 'The message text.', examples: ['Hi! How are you doing?'] }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the object was created.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({
            description: 'The user who created the object.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        direction: z
          .enum(['inbound', 'outbound-api', 'outbound-call', 'outbound-reply', 'unknown'])
          .meta({
            description: 'The direction of the message.',
            examples: ['outbound-api'],
            readOnly: true,
          })
          .exactOptional(),
        error: z
          .object({
            code: z
              .string()
              .meta({
                description:
                  'The error_code provides more information about the failure. If the message was successful, this value is null',
                examples: ['X1'],
                readOnly: true,
              })
              .exactOptional(),
            message: z
              .string()
              .meta({ examples: ['Something went wrong'], readOnly: true })
              .exactOptional(),
          })
          .meta({
            description: 'The error returned if your message status is failed or undelivered.',
            examples: [{ code: 'X1', message: 'Something went wrong' }],
            readOnly: true,
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description: 'The phone number that initiated the message.',
            examples: ['+15017122661'],
          }),
        id: z
          .string()
          .meta({
            description: 'A unique identifier for an object.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        messaging_service_id: z
          .string()
          .meta({
            description:
              'The ID of the Messaging Service used with the message. In case of Plivo this links to the Powerpack ID.',
            examples: ['123456'],
          })
          .exactOptional(),
        number_of_media_files: z
          .int()
          .meta({
            description: 'The number of media files associated with the message.',
            examples: [1],
            readOnly: true,
          })
          .exactOptional(),
        number_of_units: z
          .int()
          .meta({
            description:
              'The number of units that make up the complete message. Messages can be split up due to the constraints of the message size.',
            examples: [1],
            readOnly: true,
          })
          .exactOptional(),
        price: z
          .object({
            currency: CurrencySchema.exactOptional(),
            per_unit: z
              .string()
              .meta({ description: '', examples: ['0.01'], readOnly: true })
              .exactOptional(),
            total_amount: z
              .string()
              .meta({ description: '', examples: ['0.01'], readOnly: true })
              .exactOptional(),
          })
          .meta({
            description: 'Price of the message.',
            examples: [{ currency: 'USD', per_unit: '0.01', total_amount: '0.01' }],
            readOnly: true,
          })
          .exactOptional(),
        reference: z
          .string()
          .meta({ description: 'A client reference.', examples: ['CUST001'] })
          .exactOptional(),
        scheduled_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The scheduled date and time of the message.',
            examples: ['2020-09-30T07:43:32.000Z'],
          })
          .exactOptional(),
        sent_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time that the message was sent',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        status: z
          .enum([
            'accepted',
            'scheduled',
            'canceled',
            'queued',
            'sending',
            'sent',
            'failed',
            'delivered',
            'undelivered',
            'receiving',
            'received',
            'read',
          ])
          .meta({
            description: 'Status of the delivery of the message.',
            examples: ['sent'],
            readOnly: true,
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ examples: ['Picture'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The phone number that received the message.',
            examples: ['+15017122662'],
          }),
        type: z
          .enum(['sms', 'mms'])
          .meta({
            description: 'Set to sms for SMS messages and mms for MMS messages.',
            examples: ['sms'],
          })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the object was last updated.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({
            description: 'The user who last updated the object.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({
            description: 'Define a webhook to receive delivery notifications.',
            examples: ['https://unify.apideck.com/webhook/webhooks/eyz329dkffdl4949/x/sms'],
          })
          .exactOptional(),
      }),
    )
    .output(CreateMessageResponseSchema),
  getSmsMessagesId: oc
    .route({
      method: 'GET',
      path: '/sms/messages/{id}',
      tags: ['Messages'],
      summary: 'Get Message',
      description: 'Get Message',
      successDescription: 'Messages',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetMessageResponseSchema),
  deleteSmsMessagesId: oc
    .route({
      method: 'DELETE',
      path: '/sms/messages/{id}',
      tags: ['Messages'],
      summary: 'Delete Message',
      description: 'Delete Message',
      successDescription: 'Messages',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteMessageResponseSchema),
  patchSmsMessagesId: oc
    .route({
      method: 'PATCH',
      path: '/sms/messages/{id}',
      tags: ['Messages'],
      summary: 'Update Message',
      description: 'Update Message',
      successDescription: 'Messages',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        body: z
          .string()
          .max(1600)
          .meta({ description: 'The message text.', examples: ['Hi! How are you doing?'] }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the object was created.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({
            description: 'The user who created the object.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        direction: z
          .enum(['inbound', 'outbound-api', 'outbound-call', 'outbound-reply', 'unknown'])
          .meta({
            description: 'The direction of the message.',
            examples: ['outbound-api'],
            readOnly: true,
          })
          .exactOptional(),
        error: z
          .object({
            code: z
              .string()
              .meta({
                description:
                  'The error_code provides more information about the failure. If the message was successful, this value is null',
                examples: ['X1'],
                readOnly: true,
              })
              .exactOptional(),
            message: z
              .string()
              .meta({ examples: ['Something went wrong'], readOnly: true })
              .exactOptional(),
          })
          .meta({
            description: 'The error returned if your message status is failed or undelivered.',
            examples: [{ code: 'X1', message: 'Something went wrong' }],
            readOnly: true,
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description: 'The phone number that initiated the message.',
            examples: ['+15017122661'],
          }),
        messaging_service_id: z
          .string()
          .meta({
            description:
              'The ID of the Messaging Service used with the message. In case of Plivo this links to the Powerpack ID.',
            examples: ['123456'],
          })
          .exactOptional(),
        number_of_media_files: z
          .int()
          .meta({
            description: 'The number of media files associated with the message.',
            examples: [1],
            readOnly: true,
          })
          .exactOptional(),
        number_of_units: z
          .int()
          .meta({
            description:
              'The number of units that make up the complete message. Messages can be split up due to the constraints of the message size.',
            examples: [1],
            readOnly: true,
          })
          .exactOptional(),
        price: z
          .object({
            currency: CurrencySchema.exactOptional(),
            per_unit: z
              .string()
              .meta({ description: '', examples: ['0.01'], readOnly: true })
              .exactOptional(),
            total_amount: z
              .string()
              .meta({ description: '', examples: ['0.01'], readOnly: true })
              .exactOptional(),
          })
          .meta({
            description: 'Price of the message.',
            examples: [{ currency: 'USD', per_unit: '0.01', total_amount: '0.01' }],
            readOnly: true,
          })
          .exactOptional(),
        reference: z
          .string()
          .meta({ description: 'A client reference.', examples: ['CUST001'] })
          .exactOptional(),
        scheduled_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The scheduled date and time of the message.',
            examples: ['2020-09-30T07:43:32.000Z'],
          })
          .exactOptional(),
        sent_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time that the message was sent',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        status: z
          .enum([
            'accepted',
            'scheduled',
            'canceled',
            'queued',
            'sending',
            'sent',
            'failed',
            'delivered',
            'undelivered',
            'receiving',
            'received',
            'read',
          ])
          .meta({
            description: 'Status of the delivery of the message.',
            examples: ['sent'],
            readOnly: true,
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ examples: ['Picture'] })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The phone number that received the message.',
            examples: ['+15017122662'],
          }),
        type: z
          .enum(['sms', 'mms'])
          .meta({
            description: 'Set to sms for SMS messages and mms for MMS messages.',
            examples: ['sms'],
          })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the object was last updated.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({
            description: 'The user who last updated the object.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({
            description: 'Define a webhook to receive delivery notifications.',
            examples: ['https://unify.apideck.com/webhook/webhooks/eyz329dkffdl4949/x/sms'],
          })
          .exactOptional(),
      }),
    )
    .output(UpdateMessageResponseSchema),
}
