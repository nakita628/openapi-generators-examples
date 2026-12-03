import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListResourcePoliciesResultSchema } from '../components'

export const postListResourcePolicies = os
  .route({
    method: 'POST',
    path: '/ListResourcePolicies',
    description: 'Returns the list of resource policies in the target Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(v.object({ NextToken: v.optional(v.string()) }))
  .output(ListResourcePoliciesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
