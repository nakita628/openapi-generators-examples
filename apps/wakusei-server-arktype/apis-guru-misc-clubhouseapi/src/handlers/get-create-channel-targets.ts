import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGetCreateChannelTargets = os
  .route({
    method: 'POST',
    path: '/get_create_channel_targets',
    summary: 'is fetched when you tap Create Room',
    successStatus: 201,
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
