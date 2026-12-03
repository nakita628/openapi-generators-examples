import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListOrganizationsResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceListOrganizations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListOrganizations',
    description: "Returns summaries of the customer's organizations.",
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListOrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
