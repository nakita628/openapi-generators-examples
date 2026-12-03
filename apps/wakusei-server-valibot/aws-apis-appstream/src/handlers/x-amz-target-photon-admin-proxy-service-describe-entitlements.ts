import { os } from '@orpc/server'
import { DescribeEntitlementsRequestSchema, DescribeEntitlementsResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeEntitlements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements',
    description: 'Retrieves a list that describes one of more entitlements.',
    successDescription: 'Success',
  })
  .input(DescribeEntitlementsRequestSchema)
  .output(DescribeEntitlementsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
