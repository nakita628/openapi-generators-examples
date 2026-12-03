import { os } from '@orpc/server'
import { type } from 'arktype'
import { IamRoleSchema, OperationSchema, UserSchema } from '../components'

export const putUserId = os
  .route({
    method: 'PUT',
    path: '/user/{id}',
    tags: ['user'],
    summary: "Update a User's IAM role",
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid'), 'role?': IamRoleSchema }))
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
  .input(type({ id: type('string.uuid') }))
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
  .output(type({ 'users?': type(UserSchema).array() }))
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
    type({
      email: type('string').describe('User Email'),
      'role?': IamRoleSchema.describe('IAM Role'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
