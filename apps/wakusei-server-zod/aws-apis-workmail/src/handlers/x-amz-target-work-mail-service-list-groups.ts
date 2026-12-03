import { os } from '@orpc/server'
import * as z from 'zod'
import { ListGroupsResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListGroups',
    description: "Returns summaries of the organization's groups.",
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
            description: 'The identifier for the organization under which the groups exist.',
          }),
      ),
    }),
  )
  .output(ListGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
