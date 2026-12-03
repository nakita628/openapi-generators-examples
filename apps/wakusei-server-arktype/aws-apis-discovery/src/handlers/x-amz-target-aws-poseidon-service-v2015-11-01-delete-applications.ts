import { os } from '@orpc/server'
import { DeleteApplicationsRequestSchema, DeleteApplicationsResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101DeleteApplications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications',
    description: 'Deletes a list of applications and their associations with configuration items.',
    successDescription: 'Success',
  })
  .input(DeleteApplicationsRequestSchema)
  .output(DeleteApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
