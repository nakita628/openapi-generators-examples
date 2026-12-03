import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGetSuggestedClubInvites = os
  .route({
    method: 'POST',
    path: '/get_suggested_club_invites',
    summary: 'find users to invite to clubs based on phone number',
    successDescription: 'returns list of suggested invites.',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
