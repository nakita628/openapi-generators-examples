import { os } from '@orpc/server'
import * as v from 'valibot'

export const postInviteToApp = os
  .route({
    method: 'POST',
    path: '/invite_to_app',
    summary: 'invite a user to the app, using one of your invites',
    successStatus: 201,
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
