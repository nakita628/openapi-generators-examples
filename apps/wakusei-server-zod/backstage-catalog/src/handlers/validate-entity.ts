import { os } from '@orpc/server'
import * as z from 'zod'

export const postValidateEntity = os
  .route({
    method: 'POST',
    path: '/validate-entity',
    tags: ['Entity'],
    description: 'Validate that a passed in entity has no errors in schema.',
    successDescription: 'Ok',
  })
  .input(z.object({ location: z.string(), entity: z.record(z.string(), z.any()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
