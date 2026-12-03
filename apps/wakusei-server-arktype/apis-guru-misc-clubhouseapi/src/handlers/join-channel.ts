import { os } from '@orpc/server'
import { type } from 'arktype'

export const postJoinChannel = os
  .route({
    method: 'POST',
    path: '/join_channel',
    summary: 'join a channel.',
    successDescription: 'stuff needed to actually join a channel',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
