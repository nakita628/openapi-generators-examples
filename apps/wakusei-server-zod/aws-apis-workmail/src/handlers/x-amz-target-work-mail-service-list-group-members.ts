import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListGroupMembersResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceListGroupMembers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListGroupMembers',
    description:
      'Returns an overview of the members of a group. Users and groups can be members of a group.',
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
            description: 'The identifier for the organization under which the group exists.',
          }),
      ),
      GroupId: z.intersection(
        WorkMailIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the group to which the members (users or groups) are associated.',
          }),
      ),
    }),
  )
  .output(ListGroupMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
