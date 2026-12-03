import { os } from '@orpc/server'
import { PushV1PushRequestSchema, PushV1PushResponseSchema } from '../components'

export const postPushV1PusherServicePush = os
  .route({
    method: 'POST',
    path: '/push.v1.PusherService/Push',
    tags: ['scope/public', 'push.v1.PusherService'],
    summary: 'Push',
    successDescription: 'Success',
  })
  .input(PushV1PushRequestSchema)
  .output(PushV1PushResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
