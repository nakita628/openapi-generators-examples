import { os } from '@orpc/server'
import * as z from 'zod'
import { ListResourcePoliciesResultSchema } from '../components'

export const postListResourcePolicies = os
  .route({
    method: 'POST',
    path: '/ListResourcePolicies',
    description: 'Returns the list of resource policies in the target Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(z.object({ NextToken: z.string().exactOptional() }))
  .output(ListResourcePoliciesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
