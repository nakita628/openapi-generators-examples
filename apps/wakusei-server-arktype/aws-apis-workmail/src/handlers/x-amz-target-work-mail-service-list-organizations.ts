import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListOrganizationsResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceListOrganizations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListOrganizations',
    description: "Returns summaries of the customer's organizations.",
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListOrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
