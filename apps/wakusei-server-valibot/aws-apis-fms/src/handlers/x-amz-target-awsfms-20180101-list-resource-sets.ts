import { os } from '@orpc/server'
import { ListResourceSetsRequestSchema, ListResourceSetsResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListResourceSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListResourceSets',
    description: 'Returns an array of <code>ResourceSetSummary</code> objects.',
    successDescription: 'Success',
  })
  .input(ListResourceSetsRequestSchema)
  .output(ListResourceSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
