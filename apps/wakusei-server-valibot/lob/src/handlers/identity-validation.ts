import { os } from '@orpc/server'
import { IdentityValidationSchema, IdentityValidationWritableSchema } from '../components'

export const postIdentityValidation = os
  .route({
    method: 'POST',
    path: '/identity_validation',
    tags: ['Identity Validation'],
    summary: 'Identity Validation',
    description: 'Validates whether a given name is associated with an address.',
    successDescription: 'Returns the likelihood a given name is associated with an address.',
  })
  .input(IdentityValidationWritableSchema)
  .output(IdentityValidationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
