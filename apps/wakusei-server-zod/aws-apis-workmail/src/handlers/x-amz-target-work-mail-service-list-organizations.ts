import { os } from '@orpc/server'
import * as z from 'zod'
import { ListOrganizationsResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceListOrganizations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListOrganizations',
    description: "Returns summaries of the customer's organizations.",
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListOrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
