import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGetSuggestedClubInvites = os
  .route({
    method: 'POST',
    path: '/get_suggested_club_invites',
    summary: 'find users to invite to clubs based on phone number',
    successDescription: 'returns list of suggested invites.',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
