import { os } from '@orpc/server'
import { type } from 'arktype'
import { WAAccountResponseSchema } from '../components'

export const getWhatsappExternalId = os
  .route({
    method: 'GET',
    path: '/whatsapp/{external_id}',
    tags: ['WhatsApp'],
    summary: 'Retrieve a Whatsapp account',
    successDescription: 'OK.',
  })
  .input(type({ external_id: type('string') }))
  .output(WAAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
