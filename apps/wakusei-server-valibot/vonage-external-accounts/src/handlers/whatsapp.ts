import { os } from '@orpc/server'
import * as v from 'valibot'
import { WAAccountResponseSchema } from '../components'

export const getWhatsappExternalId = os
  .route({
    method: 'GET',
    path: '/whatsapp/{external_id}',
    tags: ['WhatsApp'],
    summary: 'Retrieve a Whatsapp account',
    successDescription: 'OK.',
  })
  .input(v.object({ external_id: v.string() }))
  .output(WAAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
