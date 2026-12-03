import { os } from '@orpc/server'
import { type } from 'arktype'

export const postLeaveChannel = os
  .route({
    method: 'POST',
    path: '/leave_channel',
    summary: 'leave a channel.',
    successDescription: 'left the channel',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
