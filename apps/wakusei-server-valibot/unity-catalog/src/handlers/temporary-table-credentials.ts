import { os } from '@orpc/server'
import { GenerateTemporaryTableCredentialSchema, TemporaryCredentialsSchema } from '../components'

export const postTemporaryTableCredentials = os
  .route({
    method: 'POST',
    path: '/temporary-table-credentials',
    tags: ['TemporaryCredentials'],
    summary: 'Generate temporary table credentials.',
    successDescription: 'Successful response',
  })
  .input(GenerateTemporaryTableCredentialSchema)
  .output(TemporaryCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
