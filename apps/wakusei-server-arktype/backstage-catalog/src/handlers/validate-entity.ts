import { os } from '@orpc/server'
import { type } from 'arktype'

export const postValidateEntity = os
  .route({
    method: 'POST',
    path: '/validate-entity',
    tags: ['Entity'],
    description: 'Validate that a passed in entity has no errors in schema.',
    successDescription: 'Ok',
  })
  .input(type({ location: 'string', entity: type({ '[string]': 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
