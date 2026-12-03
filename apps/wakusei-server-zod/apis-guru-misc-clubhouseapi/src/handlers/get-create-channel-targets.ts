import { os } from '@orpc/server'
import * as z from 'zod'

export const postGetCreateChannelTargets = os
  .route({
    method: 'POST',
    path: '/get_create_channel_targets',
    summary: 'is fetched when you tap Create Room',
    successStatus: 201,
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
