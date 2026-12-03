import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListResourcePoliciesResultSchema } from '../components'

export const postListResourcePolicies = os
  .route({
    method: 'POST',
    path: '/ListResourcePolicies',
    description: 'Returns the list of resource policies in the target Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(type({ 'NextToken?': type('string') }))
  .output(ListResourcePoliciesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
