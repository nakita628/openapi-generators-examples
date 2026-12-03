import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListGroupsResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListGroups',
    description: "Returns summaries of the organization's groups.",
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
          v.description('The identifier for the organization under which the groups exist.'),
        ),
      ]),
    }),
  )
  .output(ListGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
