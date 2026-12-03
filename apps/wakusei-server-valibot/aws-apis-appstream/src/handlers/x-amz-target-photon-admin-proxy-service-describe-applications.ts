import { os } from '@orpc/server'
import { DescribeApplicationsRequestSchema, DescribeApplicationsResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeApplications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplications',
    description: 'Retrieves a list that describes one or more applications.',
    successDescription: 'Success',
  })
  .input(DescribeApplicationsRequestSchema)
  .output(DescribeApplicationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
