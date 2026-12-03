import { os } from '@orpc/server'
import * as z from 'zod'
import { CheckContactRequestBodySchema, CheckContactSchema } from '../components'

export const postWhatsappContacts = os
  .route({
    method: 'POST',
    path: '/whatsapp_contacts',
    tags: ['WhatsApp Contacts'],
    summary: 'Check Contact',
    description:
      "Verify that a phone number belongs to a valid WhatsApp account. You must ensure that the status is valid before you can message a user, and you'll get their WhatsApp ID to use for messaging.",
    successDescription: 'Successful response with details about WhatsApp contact(s).',
  })
  .input(CheckContactRequestBodySchema)
  .output(z.object({ data: z.array(CheckContactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
