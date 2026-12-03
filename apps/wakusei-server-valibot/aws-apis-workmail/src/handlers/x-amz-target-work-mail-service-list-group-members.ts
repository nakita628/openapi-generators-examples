import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier for the organization under which the group exists.'),
        ),
      ]),
      GroupId: v.intersect([
        WorkMailIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the group to which the members (users or groups) are associated.',
          ),
        ),
      ]),
    }),
  )
  .output(ListGroupMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
