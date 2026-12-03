import { os } from '@orpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

export const postUser = os
  .route({
    method: 'POST',
    path: '/user',
    tags: ['user'],
    summary: 'Create user',
    description: 'This can only be done by the logged in user.',
    successStatus: 201,
  })
  .input(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserCreateWithArray = os
  .route({
    method: 'POST',
    path: '/user/createWithArray',
    tags: ['user'],
    summary: 'Creates list of users with given input array',
    successStatus: 201,
  })
  .input(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserCreateWithList = os
  .route({
    method: 'POST',
    path: '/user/createWithList',
    tags: ['user'],
    summary: 'Creates list of users with given input array',
    successStatus: 201,
  })
  .input(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserLogin = os
  .route({
    method: 'GET',
    path: '/user/login',
    tags: ['user'],
    summary: 'Logs user into the system',
    successDescription: 'successful operation',
  })
  .input(z.object({ username: z.string(), password: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserLogout = os
  .route({
    method: 'GET',
    path: '/user/logout',
    tags: ['user'],
    summary: 'Logs out current logged in user session',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUsername = os
  .route({
    method: 'GET',
    path: '/user/{username}',
    tags: ['user'],
    summary: 'Get user by user name',
    successDescription: 'successful operation',
  })
  .input(z.object({ username: z.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUsername = os
  .route({
    method: 'PUT',
    path: '/user/{username}',
    tags: ['user'],
    summary: 'Updated user',
    description: 'This can only be done by the logged in user.',
  })
  .input(
    z.object({
      username: z.string(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      firstName: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
      email: z.string().exactOptional(),
      password: z.string().exactOptional(),
      phone: z.string().exactOptional(),
      userStatus: z.int32().meta({ description: 'User Status' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUsername = os
  .route({
    method: 'DELETE',
    path: '/user/{username}',
    tags: ['user'],
    summary: 'Delete user',
    description: 'This can only be done by the logged in user.',
    successStatus: 204,
  })
  .input(z.object({ username: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
