import { os } from '@orpc/server'
import { GenerateTemporaryPathCredentialSchema, TemporaryCredentialsSchema } from '../components'

export const postTemporaryPathCredentials = os
  .route({
    method: 'POST',
    path: '/temporary-path-credentials',
    tags: ['TemporaryCredentials'],
    summary: 'Generate temporary path credentials.',
    successDescription: 'Successful response',
  })
  .input(GenerateTemporaryPathCredentialSchema)
  .output(TemporaryCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
