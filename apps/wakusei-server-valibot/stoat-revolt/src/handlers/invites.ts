import { os } from '@orpc/server'
import * as v from 'valibot'
import { IdSchema, InviteJoinResponseSchema, InviteResponseSchema } from '../components'

export const getInvitesTarget = os
  .route({
    method: 'GET',
    path: '/invites/{target}',
    tags: ['Invites'],
    summary: 'Fetch Invite',
    description: 'Fetch an invite by its id.',
  })
  .input(v.object({ target: IdSchema }))
  .output(InviteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitesTarget = os
  .route({
    method: 'POST',
    path: '/invites/{target}',
    tags: ['Invites'],
    summary: 'Join Invite',
    description: 'Join an invite by its ID',
  })
  .input(v.object({ target: IdSchema }))
  .output(InviteJoinResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInvitesTarget = os
  .route({
    method: 'DELETE',
    path: '/invites/{target}',
    tags: ['Invites'],
    summary: 'Delete Invite',
    description: 'Delete an invite by its id.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ target: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
