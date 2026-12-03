import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ payload: v.optional(QueryBannedUsersRequestSchema) }))
  .output(QueryBannedUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
