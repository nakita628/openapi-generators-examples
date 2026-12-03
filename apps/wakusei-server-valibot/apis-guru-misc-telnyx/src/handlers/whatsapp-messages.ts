import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: MessageSchema })))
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
    v.object({
      message_id: v.string(),
      status: v.optional(v.string(), 'read'),
      whatsapp_user_id: v.pipe(
        v.string(),
        v.description("The user's WhatsApp ID."),
        v.metadata({ examples: ['15125551212'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
