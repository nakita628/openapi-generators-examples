import { os } from '@orpc/server'
import { GenerateTemporaryVolumeCredentialSchema, TemporaryCredentialsSchema } from '../components'

export const postTemporaryVolumeCredentials = os
  .route({
    method: 'POST',
    path: '/temporary-volume-credentials',
    tags: ['TemporaryCredentials'],
    summary: 'Generate temporary volume credentials.',
    successDescription: 'Successful response',
  })
  .input(GenerateTemporaryVolumeCredentialSchema)
  .output(TemporaryCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
