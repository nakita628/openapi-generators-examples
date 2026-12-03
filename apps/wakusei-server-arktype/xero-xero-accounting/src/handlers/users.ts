import { os } from '@orpc/server'
import { type } from 'arktype'
import { UsersSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/Users',
    tags: ['Accounting'],
    summary: 'Retrieves users',
    successDescription: 'Success - return response of type Users array of all User',
  })
  .input(type({ 'where?': type('string'), 'order?': type('string') }))
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserID = os
  .route({
    method: 'GET',
    path: '/Users/{UserID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific user',
    successDescription: 'Success - return response of type Users array of specified User',
  })
  .input(type({ UserID: type('string.uuid') }))
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
