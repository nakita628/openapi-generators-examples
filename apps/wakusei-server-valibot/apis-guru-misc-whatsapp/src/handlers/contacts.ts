import { os } from '@orpc/server'
import { CheckContactRequestBodySchema, CheckContactResponseSchema } from '../components'

export const postContacts = os
  .route({ method: 'POST', path: '/contacts', tags: ['Contacts'], summary: 'Check-Contact' })
  .input(CheckContactRequestBodySchema)
  .output(CheckContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
