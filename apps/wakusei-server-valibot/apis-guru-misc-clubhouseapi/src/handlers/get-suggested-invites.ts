import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGetSuggestedInvites = os
  .route({
    method: 'POST',
    path: '/get_suggested_invites',
    summary: 'find users to invite based on phone number.',
    description:
      "(also see https://zerforschung.org/posts/clubhouse-telefonnummern-en/ for @zerforschung's analysis of the privacy implications of this API)",
    successDescription: 'returns list of users that can be invited.',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
