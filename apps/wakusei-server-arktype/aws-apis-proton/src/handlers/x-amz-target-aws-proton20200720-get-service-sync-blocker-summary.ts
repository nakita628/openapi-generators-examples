import { os } from '@orpc/server'
import {
  GetServiceSyncBlockerSummaryInputSchema,
  GetServiceSyncBlockerSummaryOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720GetServiceSyncBlockerSummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary',
    description: 'Get detailed data for the service sync blocker summary.',
    successDescription: 'Success',
  })
  .input(GetServiceSyncBlockerSummaryInputSchema)
  .output(GetServiceSyncBlockerSummaryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
