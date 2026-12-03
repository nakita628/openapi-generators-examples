import { os } from '@orpc/server'
import { AccessCredentialSchema, CredentialListSchema, UserSchema } from '../components'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['Identity'],
    summary: 'List authenticated user info',
    successDescription: "User details for caller's user",
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserCredentials = os
  .route({
    method: 'GET',
    path: '/user/credentials',
    tags: ['Identity'],
    summary: 'Get current credential summary',
    successDescription: 'User credential listing',
  })
  .output(CredentialListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserCredentials = os
  .route({
    method: 'POST',
    path: '/user/credentials',
    tags: ['Identity'],
    summary: 'add/replace credential',
    successDescription: 'Add a credential, overwritting if already exists',
  })
  .input(AccessCredentialSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
