import { os } from '@orpc/server'
import * as z from 'zod'
import { UsersSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/Users',
    tags: ['Accounting'],
    summary: 'Retrieves users',
    successDescription: 'Success - return response of type Users array of all User',
  })
  .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
  .input(z.object({ UserID: z.uuid() }))
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
