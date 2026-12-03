import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListResourcesResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListResources',
    description: "Returns summaries of the organization's resources.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier for the organization under which the resources exist.'),
        ),
      ]),
    }),
  )
  .output(ListResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
