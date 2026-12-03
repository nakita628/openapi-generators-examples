import { os } from '@orpc/server'
import * as z from 'zod'
import { AuthenticationInfoQueryResultSchema, NameIdPairSchema } from '../components'

export const getAuthKeys = os
  .route({
    method: 'GET',
    path: '/Auth/Keys',
    tags: ['ApiKey'],
    summary: 'Get all keys.',
    successDescription: 'Api keys retrieved.',
  })
  .output(AuthenticationInfoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthKeys = os
  .route({
    method: 'POST',
    path: '/Auth/Keys',
    tags: ['ApiKey'],
    summary: 'Create a new api key.',
    successStatus: 204,
    successDescription: 'Api key created.',
  })
  .input(
    z.object({
      app: z.string().meta({ description: 'Name of the app using the authentication key.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthKeysKey = os
  .route({
    method: 'DELETE',
    path: '/Auth/Keys/{key}',
    tags: ['ApiKey'],
    summary: 'Remove an api key.',
    successStatus: 204,
    successDescription: 'Api key deleted.',
  })
  .input(z.object({ key: z.string().meta({ description: 'The access token to delete.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthPasswordResetProviders = os
  .route({
    method: 'GET',
    path: '/Auth/PasswordResetProviders',
    tags: ['Session'],
    summary: 'Get all password reset providers.',
    successDescription: 'Password reset providers retrieved.',
  })
  .output(z.array(NameIdPairSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthProviders = os
  .route({
    method: 'GET',
    path: '/Auth/Providers',
    tags: ['Session'],
    summary: 'Get all auth providers.',
    successDescription: 'Auth providers retrieved.',
  })
  .output(z.array(NameIdPairSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
