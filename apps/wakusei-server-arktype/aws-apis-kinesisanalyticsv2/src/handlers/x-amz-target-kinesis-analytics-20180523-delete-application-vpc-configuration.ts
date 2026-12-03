import { os } from '@orpc/server'
import {
  DeleteApplicationVpcConfigurationRequestSchema,
  DeleteApplicationVpcConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration',
    description: 'Removes a VPC configuration from a Kinesis Data Analytics application.',
    successDescription: 'Success',
  })
  .input(DeleteApplicationVpcConfigurationRequestSchema)
  .output(DeleteApplicationVpcConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
