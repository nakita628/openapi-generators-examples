import { os } from '@orpc/server'
import { ListServiceVersionsRequestSchema, ListServiceVersionsResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceListServiceVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
    description:
      'Lists all supported versions for Snow on-device services. Returns an array of <code>ServiceVersion</code> object containing the supported versions for a particular service.',
    successDescription: 'Success',
  })
  .input(ListServiceVersionsRequestSchema)
  .output(ListServiceVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
