import { os } from '@orpc/server'
import { GetImportRequestSchema, GetImportResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetImport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetImport',
    description: ' Returns information about a specific import. ',
    successDescription: 'Success',
  })
  .input(GetImportRequestSchema)
  .output(GetImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
