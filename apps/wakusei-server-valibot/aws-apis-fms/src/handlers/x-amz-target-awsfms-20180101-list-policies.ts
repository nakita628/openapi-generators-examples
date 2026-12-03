import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListPoliciesResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListPolicies',
    description: 'Returns an array of <code>PolicySummary</code> objects.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
