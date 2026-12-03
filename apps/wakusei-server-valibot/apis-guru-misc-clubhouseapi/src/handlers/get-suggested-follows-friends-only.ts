import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGetSuggestedFollowsFriendsOnly = os
  .route({
    method: 'POST',
    path: '/get_suggested_follows_friends_only',
    summary: 'find people to follow by uploading contacts during signup',
    successDescription: 'returns list of users and clubs',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
