import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListMailboxPermissionsResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceListMailboxPermissions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListMailboxPermissions',
    description:
      'Lists the mailbox permissions associated with a user, group, or resource mailbox.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      OrganizationId: type(OrganizationIdSchema).and(
        type('unknown').describe(
          'The identifier of the organization under which the user, group, or resource exists.',
        ),
      ),
      EntityId: type(WorkMailIdentifierSchema).and(
        type('unknown').describe(
          'The identifier of the user, group, or resource for which to list mailbox permissions.',
        ),
      ),
    }),
  )
  .output(ListMailboxPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
