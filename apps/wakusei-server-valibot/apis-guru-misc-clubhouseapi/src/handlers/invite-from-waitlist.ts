import { os } from '@orpc/server'
import * as v from 'valibot'

export const postInviteFromWaitlist = os
  .route({
    method: 'POST',
    path: '/invite_from_waitlist',
    summary: 'wave to another user on the waitlist to give them access',
    successStatus: 201,
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
