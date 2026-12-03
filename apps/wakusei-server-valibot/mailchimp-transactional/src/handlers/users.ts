import { os } from '@orpc/server'
import {
  UsersInfoRequestSchema,
  UsersInfoResponseSchema,
  UsersPing2RequestSchema,
  UsersPing2ResponseSchema,
  UsersPingRequestSchema,
  UsersPingResponseSchema,
  UsersSendersRequestSchema,
  UsersSendersResponseSchema,
} from '../components'

export const postUsersInfo = os
  .route({
    method: 'POST',
    path: '/users/info',
    tags: ['Users'],
    summary: 'Return the information about the API-connected user',
    description:
      'Returns user account information including username, reputation, quota, and historical sending stats',
    successDescription: 'Success',
  })
  .input(UsersInfoRequestSchema)
  .output(UsersInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersPing = os
  .route({
    method: 'POST',
    path: '/users/ping',
    tags: ['Users'],
    summary: 'Validate an API key and respond to a ping',
    description: "Returns 'PONG!'.",
    successDescription: 'Success',
  })
  .input(UsersPingRequestSchema)
  .output(UsersPingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersPing2 = os
  .route({
    method: 'POST',
    path: '/users/ping2',
    tags: ['Users'],
    summary: 'Validate an API key and respond to a ping (strict JSON parser version)',
    description: 'Validate an API key and respond to a ping (strict JSON parser version)',
    successDescription: 'Success',
  })
  .input(UsersPing2RequestSchema)
  .output(UsersPing2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersSenders = os
  .route({
    method: 'POST',
    path: '/users/senders',
    tags: ['Users'],
    summary: 'Return the senders that have tried to use this account',
    description:
      'Returns an array of sender data for each sending address used by the account, both verified and unverified',
    successDescription: 'Success',
  })
  .input(UsersSendersRequestSchema)
  .output(UsersSendersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
