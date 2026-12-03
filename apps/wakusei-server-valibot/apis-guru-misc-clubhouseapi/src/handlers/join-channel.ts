import { os } from '@orpc/server'
import * as v from 'valibot'

export const postJoinChannel = os
  .route({
    method: 'POST',
    path: '/join_channel',
    summary: 'join a channel.',
    successDescription: 'stuff needed to actually join a channel',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
