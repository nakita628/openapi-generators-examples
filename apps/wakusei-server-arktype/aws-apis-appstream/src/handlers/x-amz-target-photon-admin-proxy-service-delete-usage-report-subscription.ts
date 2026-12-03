import { os } from '@orpc/server'
import {
  DeleteUsageReportSubscriptionRequestSchema,
  DeleteUsageReportSubscriptionResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription',
    description: 'Disables usage report generation.',
    successDescription: 'Success',
  })
  .input(DeleteUsageReportSubscriptionRequestSchema)
  .output(DeleteUsageReportSubscriptionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
