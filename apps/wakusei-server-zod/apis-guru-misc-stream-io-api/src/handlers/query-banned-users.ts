import { os } from '@orpc/server'
import * as z from 'zod'
import { QueryBannedUsersRequestSchema, QueryBannedUsersResponseSchema } from '../components'

export const getQueryBannedUsers = os
  .route({
    method: 'GET',
    path: '/query_banned_users',
    tags: ['Users', 'Moderation'],
    summary: 'Query Banned Users',
    description: 'Find and filter channel scoped or global user bans',
    successDescription: 'Successful response',
  })
  .input(z.object({ payload: QueryBannedUsersRequestSchema.exactOptional() }))
  .output(QueryBannedUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
