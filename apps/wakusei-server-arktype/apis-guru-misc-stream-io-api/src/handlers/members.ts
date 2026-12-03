import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'payload?': QueryMembersRequestSchema }))
  .output(MembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
