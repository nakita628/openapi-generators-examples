import { os } from '@orpc/server'
import { ListInstanceProfilesRequestSchema, ListInstanceProfilesResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListInstanceProfiles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListInstanceProfiles',
    description: 'Returns information about all the instance profiles in an AWS account.',
    successDescription: 'Success',
  })
  .input(ListInstanceProfilesRequestSchema)
  .output(ListInstanceProfilesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
