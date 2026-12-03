import { os } from '@orpc/server'
import {
  DescribeUsageReportSubscriptionsRequestSchema,
  DescribeUsageReportSubscriptionsResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
    description: 'Retrieves a list that describes one or more usage report subscriptions.',
    successDescription: 'Success',
  })
  .input(DescribeUsageReportSubscriptionsRequestSchema)
  .output(DescribeUsageReportSubscriptionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
