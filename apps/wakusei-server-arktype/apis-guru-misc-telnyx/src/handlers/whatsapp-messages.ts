import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateWhatsAppMessageRequestSchema, MessageSchema } from '../components'

export const postWhatsappMessages = os
  .route({
    method: 'POST',
    path: '/whatsapp_messages',
    tags: ['WhatsApp Messages'],
    summary: 'Send Message',
    description: 'Send text messages, media/documents, and message templates to your customers.',
    successDescription: 'Successful response',
  })
  .input(CreateWhatsAppMessageRequestSchema)
  .output(type({ 'data?': MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWhatsappMessagesMessageId = os
  .route({
    method: 'PATCH',
    path: '/whatsapp_messages/{message_id}',
    tags: ['WhatsApp Messages'],
    summary: 'Mark Message As Read',
    description: 'Mark a message as read.',
    successStatus: 204,
    successDescription: 'Request successful, empty response body.',
  })
  .input(
    type({
      message_id: type('string'),
      status: type('string'),
      whatsapp_user_id: type('string').describe("The user's WhatsApp ID."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
