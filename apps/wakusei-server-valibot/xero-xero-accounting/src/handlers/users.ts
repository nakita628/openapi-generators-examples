import { os } from '@orpc/server'
import * as v from 'valibot'
import { UsersSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/Users',
    tags: ['Accounting'],
    summary: 'Retrieves users',
    successDescription: 'Success - return response of type Users array of all User',
  })
  .input(v.object({ where: v.optional(v.string()), order: v.optional(v.string()) }))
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
  .input(
    v.object({
      UserID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
