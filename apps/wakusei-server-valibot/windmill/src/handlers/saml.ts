import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSamlTestMetadata = os
  .route({
    method: 'POST',
    path: '/saml/test_metadata',
    tags: ['setting'],
    summary: 'test metadata',
    successDescription: 'status',
  })
  .input(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
