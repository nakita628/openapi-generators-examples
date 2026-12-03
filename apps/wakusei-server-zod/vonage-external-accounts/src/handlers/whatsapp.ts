import { os } from '@orpc/server'
import * as z from 'zod'
import { WAAccountResponseSchema } from '../components'

export const getWhatsappExternalId = os
  .route({
    method: 'GET',
    path: '/whatsapp/{external_id}',
    tags: ['WhatsApp'],
    summary: 'Retrieve a Whatsapp account',
    successDescription: 'OK.',
  })
  .input(z.object({ external_id: z.string() }))
  .output(WAAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
