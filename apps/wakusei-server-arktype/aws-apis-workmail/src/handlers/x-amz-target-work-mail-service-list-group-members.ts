import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      OrganizationId: type(OrganizationIdSchema).and(
        type('unknown').describe(
          'The identifier for the organization under which the group exists.',
        ),
      ),
      GroupId: type(WorkMailIdentifierSchema).and(
        type('unknown').describe(
          'The identifier for the group to which the members (users or groups) are associated.',
        ),
      ),
    }),
  )
  .output(ListGroupMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
