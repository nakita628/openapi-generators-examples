import { os } from '@orpc/server'
import * as z from 'zod'
import { ListResourcesResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListResources',
    description: "Returns summaries of the organization's resources.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      OrganizationId: z.intersection(
        OrganizationIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier for the organization under which the resources exist.',
          }),
      ),
    }),
  )
  .output(ListResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
