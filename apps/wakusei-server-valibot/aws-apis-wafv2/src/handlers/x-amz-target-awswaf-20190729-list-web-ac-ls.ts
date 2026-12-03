import { os } from '@orpc/server'
import { ListWebACLsRequestSchema, ListWebACLsResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729ListWebACLs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListWebACLs',
    description:
      'Retrieves an array of <a>WebACLSummary</a> objects for the web ACLs that you manage.',
    successDescription: 'Success',
  })
  .input(ListWebACLsRequestSchema)
  .output(ListWebACLsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
