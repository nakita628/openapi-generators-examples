import { os } from '@orpc/server'
import { StopImportRequestSchema, StopImportResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopImport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopImport',
    description: ' Stops a specified import. ',
    successDescription: 'Success',
  })
  .input(StopImportRequestSchema)
  .output(StopImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
