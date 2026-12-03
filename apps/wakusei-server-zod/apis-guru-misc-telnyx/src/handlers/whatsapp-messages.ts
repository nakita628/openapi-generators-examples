import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ data: MessageSchema.exactOptional() }))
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
    z.object({
      message_id: z.string(),
      status: z.string().default('read'),
      whatsapp_user_id: z
        .string()
        .meta({ description: "The user's WhatsApp ID.", examples: ['15125551212'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
