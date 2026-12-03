import { os } from '@orpc/server'
import {
  GenerateTemporaryModelVersionCredentialSchema,
  TemporaryCredentialsSchema,
} from '../components'

export const postTemporaryModelVersionCredentials = os
  .route({
    method: 'POST',
    path: '/temporary-model-version-credentials',
    tags: ['TemporaryCredentials'],
    summary:
      'Generate temporary model version credentials. These credentials are used by clients to write and retrieve model artifacts from the model versions external storage location.',
    successDescription: 'Successful response',
  })
  .input(GenerateTemporaryModelVersionCredentialSchema)
  .output(TemporaryCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
