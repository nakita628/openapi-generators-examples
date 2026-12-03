import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListPoliciesResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListPolicies',
    description: 'Returns an array of <code>PolicySummary</code> objects.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
