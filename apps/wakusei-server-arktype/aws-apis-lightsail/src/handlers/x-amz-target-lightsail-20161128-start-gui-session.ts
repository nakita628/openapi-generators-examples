import { os } from '@orpc/server'
import { StartGUISessionRequestSchema, StartGUISessionResultSchema } from '../components'

export const postXAmzTargetLightsail20161128StartGUISession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.StartGUISession',
    description:
      'Initiates a graphical user interface (GUI) session that’s used to access a virtual computer’s operating system and application. The session will be active for 1 hour. Use this action to resume the session after it expires. ',
    successDescription: 'Success',
  })
  .input(StartGUISessionRequestSchema)
  .output(StartGUISessionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
