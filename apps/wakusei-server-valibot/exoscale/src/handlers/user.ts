import { os } from '@orpc/server'
import * as v from 'valibot'
import { IamRoleSchema, OperationSchema, UserSchema } from '../components'

export const putUserId = os
  .route({
    method: 'PUT',
    path: '/user/{id}',
    tags: ['user'],
    summary: "Update a User's IAM role",
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      role: v.optional(IamRoleSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserId = os
  .route({
    method: 'DELETE',
    path: '/user/{id}',
    tags: ['user'],
    summary: 'Delete User',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['user'],
    summary: 'List Users',
    successDescription: '200',
  })
  .output(v.partial(v.object({ users: v.array(UserSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUser = os
  .route({
    method: 'POST',
    path: '/user',
    tags: ['user'],
    summary: 'Create a User',
    successDescription: '200',
  })
  .input(
    v.object({
      email: v.pipe(v.string(), v.description('User Email')),
      role: v.optional(v.pipe(IamRoleSchema, v.description('IAM Role'))),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
