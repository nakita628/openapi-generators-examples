import { os } from '@orpc/server'
import { GetModelVersionRequestSchema, GetModelVersionResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetModelVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetModelVersion',
    description: 'Gets the details of the specified model version.',
    successDescription: 'Success',
  })
  .input(GetModelVersionRequestSchema)
  .output(GetModelVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
