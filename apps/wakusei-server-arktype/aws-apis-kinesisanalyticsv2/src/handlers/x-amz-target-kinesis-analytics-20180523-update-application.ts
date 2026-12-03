import { os } from '@orpc/server'
import { UpdateApplicationRequestSchema, UpdateApplicationResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20180523UpdateApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication',
    description:
      "<p>Updates an existing Kinesis Data Analytics application. Using this operation, you can update application code, input configuration, and output configuration. </p> <p>Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update your application. </p> <note> <p>You cannot update the <code>RuntimeEnvironment</code> of an existing application. If you need to update an application's <code>RuntimeEnvironment</code>, you must delete the application and create it again.</p> </note>",
    successDescription: 'Success',
  })
  .input(UpdateApplicationRequestSchema)
  .output(UpdateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
