import { os } from '@orpc/server'
import * as v from 'valibot'

export const postLeaveChannel = os
  .route({
    method: 'POST',
    path: '/leave_channel',
    summary: 'leave a channel.',
    successDescription: 'left the channel',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
