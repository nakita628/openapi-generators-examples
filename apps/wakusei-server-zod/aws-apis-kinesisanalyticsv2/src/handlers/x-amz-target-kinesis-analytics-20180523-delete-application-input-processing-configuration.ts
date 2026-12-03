import { os } from '@orpc/server'
import {
  DeleteApplicationInputProcessingConfigurationRequestSchema,
  DeleteApplicationInputProcessingConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfiguration =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration',
      description: 'Deletes an <a>InputProcessingConfiguration</a> from an input.',
      successDescription: 'Success',
    })
    .input(DeleteApplicationInputProcessingConfigurationRequestSchema)
    .output(DeleteApplicationInputProcessingConfigurationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
