import { os } from '@orpc/server'
import * as z from 'zod'
import { IamRoleSchema, OperationSchema, UserSchema } from '../components'

export const putUserId = os
  .route({
    method: 'PUT',
    path: '/user/{id}',
    tags: ['user'],
    summary: "Update a User's IAM role",
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), role: IamRoleSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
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
  .output(z.object({ users: z.array(UserSchema).exactOptional() }))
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
    z.object({
      email: z.string().meta({ description: 'User Email' }),
      role: IamRoleSchema.meta({ description: 'IAM Role' }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
