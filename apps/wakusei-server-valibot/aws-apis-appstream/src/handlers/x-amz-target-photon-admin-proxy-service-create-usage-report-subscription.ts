import { os } from '@orpc/server'
import {
  CreateUsageReportSubscriptionRequestSchema,
  CreateUsageReportSubscriptionResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription',
    description: 'Creates a usage report subscription. Usage reports are generated daily.',
    successDescription: 'Success',
  })
  .input(CreateUsageReportSubscriptionRequestSchema)
  .output(CreateUsageReportSubscriptionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
