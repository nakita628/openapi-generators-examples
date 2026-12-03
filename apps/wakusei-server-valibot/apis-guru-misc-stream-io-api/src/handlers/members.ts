import { os } from '@orpc/server'
import * as v from 'valibot'
import { MembersResponseSchema, QueryMembersRequestSchema } from '../components'

export const getMembers = os
  .route({
    method: 'GET',
    path: '/members',
    tags: ['Channels'],
    summary: 'Query members',
    description: 'Find and filter channel members',
    successDescription: 'Successful response',
  })
  .input(v.object({ payload: v.optional(QueryMembersRequestSchema) }))
  .output(MembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
