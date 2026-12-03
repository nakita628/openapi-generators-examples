import { os } from '@orpc/server'
import { ListIPSetsRequestSchema, ListIPSetsResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729ListIPSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListIPSets',
    description:
      'Retrieves an array of <a>IPSetSummary</a> objects for the IP sets that you manage.',
    successDescription: 'Success',
  })
  .input(ListIPSetsRequestSchema)
  .output(ListIPSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
