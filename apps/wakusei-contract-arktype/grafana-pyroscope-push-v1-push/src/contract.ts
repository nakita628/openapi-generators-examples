import { oc } from '@orpc/contract'
import { PushV1PushRequestSchema, PushV1PushResponseSchema } from './components'

export const contract = {
  postPushV1PusherServicePush: oc
    .route({
      method: 'POST',
      path: '/push.v1.PusherService/Push',
      tags: ['scope/public', 'push.v1.PusherService'],
      summary: 'Push',
      successDescription: 'Success',
    })
    .input(PushV1PushRequestSchema)
    .output(PushV1PushResponseSchema),
}
