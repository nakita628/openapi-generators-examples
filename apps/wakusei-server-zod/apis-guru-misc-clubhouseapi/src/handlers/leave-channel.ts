import { os } from '@orpc/server'
import * as z from 'zod'

export const postLeaveChannel = os
  .route({
    method: 'POST',
    path: '/leave_channel',
    summary: 'leave a channel.',
    successDescription: 'left the channel',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
