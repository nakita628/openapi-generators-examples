import { os } from '@orpc/server'
import { StopGUISessionRequestSchema, StopGUISessionResultSchema } from '../components'

export const postXAmzTargetLightsail20161128StopGUISession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.StopGUISession',
    description:
      'Terminates a web-based NICE DCV session that’s used to access a virtual computer’s operating system or application. The session will close and any unsaved data will be lost.',
    successDescription: 'Success',
  })
  .input(StopGUISessionRequestSchema)
  .output(StopGUISessionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
