import { os } from '@orpc/server'
import { UpdateFlywheelRequestSchema, UpdateFlywheelResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127UpdateFlywheel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.UpdateFlywheel',
    description: 'Update the configuration information for an existing flywheel.',
    successDescription: 'Success',
  })
  .input(UpdateFlywheelRequestSchema)
  .output(UpdateFlywheelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
