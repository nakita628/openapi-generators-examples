import { os } from '@orpc/server'
import { CredentialsWithSecretSchema, SetupSchema, SetupStateSchema } from '../components'

export const getSetupLakefs = os
  .route({
    method: 'GET',
    path: '/setup_lakefs',
    tags: ['internal'],
    summary: 'check if the lakeFS installation is already set up',
    successDescription: 'lakeFS setup state',
  })
  .output(SetupStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupLakefs = os
  .route({
    method: 'POST',
    path: '/setup_lakefs',
    tags: ['internal'],
    summary: 'setup lakeFS and create a first user',
    successDescription: 'user created successfully',
  })
  .input(SetupSchema)
  .output(CredentialsWithSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
