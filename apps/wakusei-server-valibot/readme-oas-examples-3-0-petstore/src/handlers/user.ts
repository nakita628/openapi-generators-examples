import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserCreateWithList = os
  .route({
    method: 'POST',
    path: '/user/createWithList',
    tags: ['user'],
    summary: 'Creates list of users with given input array',
    successStatus: 201,
  })
  .input(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserLogin = os
  .route({
    method: 'GET',
    path: '/user/login',
    tags: ['user'],
    summary: 'Logs user into the system',
    successDescription: 'successful operation',
  })
  .input(v.object({ username: v.string(), password: v.string() }))
  .output(v.string())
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
  .input(v.object({ username: v.string() }))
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
    v.object({
      username: v.string(),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      firstName: v.optional(v.string()),
      lastName: v.optional(v.string()),
      email: v.optional(v.string()),
      password: v.optional(v.string()),
      phone: v.optional(v.string()),
      userStatus: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('User Status'),
        ),
      ),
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
  .input(v.object({ username: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
