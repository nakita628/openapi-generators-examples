import { os } from '@orpc/server'
import * as z from 'zod'

export const postInviteFromWaitlist = os
  .route({
    method: 'POST',
    path: '/invite_from_waitlist',
    summary: 'wave to another user on the waitlist to give them access',
    successStatus: 201,
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
