import { os } from '@orpc/server'
import * as z from 'zod'

export const postJoinChannel = os
  .route({
    method: 'POST',
    path: '/join_channel',
    summary: 'join a channel.',
    successDescription: 'stuff needed to actually join a channel',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
