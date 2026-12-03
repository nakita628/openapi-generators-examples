import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSamlTestMetadata = os
  .route({
    method: 'POST',
    path: '/saml/test_metadata',
    tags: ['setting'],
    summary: 'test metadata',
    successDescription: 'status',
  })
  .input(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
