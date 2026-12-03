import { os } from '@orpc/server'
import * as v from 'valibot'

export const postValidateEntity = os
  .route({
    method: 'POST',
    path: '/validate-entity',
    tags: ['Entity'],
    description: 'Validate that a passed in entity has no errors in schema.',
    successDescription: 'Ok',
  })
  .input(v.object({ location: v.string(), entity: v.record(v.string(), v.any()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
