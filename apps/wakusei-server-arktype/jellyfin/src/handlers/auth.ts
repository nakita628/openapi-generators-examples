import { os } from '@orpc/server'
import { type } from 'arktype'
import { AuthenticationInfoQueryResultSchema, NameIdPairSchema } from '../components'

export const getAuthKeys = os
  .route({
    method: 'GET',
    path: '/Auth/Keys',
    tags: ['Authentication'],
    summary: 'Get all keys.',
    successDescription: 'Api keys retrieved.',
  })
  .output(AuthenticationInfoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthKeys = os
  .route({
    method: 'POST',
    path: '/Auth/Keys',
    tags: ['Authentication'],
    summary: 'Create a new api key.',
    successStatus: 204,
    successDescription: 'Api key created.',
  })
  .input(type({ app: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthKeysKey = os
  .route({
    method: 'DELETE',
    path: '/Auth/Keys/{key}',
    tags: ['Authentication'],
    summary: 'Remove an api key.',
    successStatus: 204,
    successDescription: 'Api key deleted.',
  })
  .input(type({ key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthPasswordResetProviders = os
  .route({
    method: 'GET',
    path: '/Auth/PasswordResetProviders',
    tags: ['Authentication'],
    summary: 'Get all password reset providers.',
    successDescription: 'Password reset providers retrieved.',
  })
  .output(type(NameIdPairSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthProviders = os
  .route({
    method: 'GET',
    path: '/Auth/Providers',
    tags: ['Authentication'],
    summary: 'Get all auth providers.',
    successDescription: 'Auth providers retrieved.',
  })
  .output(type(NameIdPairSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
