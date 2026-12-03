import { os } from '@orpc/server'
import { GetDetectorVersionRequestSchema, GetDetectorVersionResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetDetectorVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectorVersion',
    description: 'Gets a particular detector version. ',
    successDescription: 'Success',
  })
  .input(GetDetectorVersionRequestSchema)
  .output(GetDetectorVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
