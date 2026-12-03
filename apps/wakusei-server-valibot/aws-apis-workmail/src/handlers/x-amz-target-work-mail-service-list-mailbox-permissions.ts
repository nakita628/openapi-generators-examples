import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the organization under which the user, group, or resource exists.',
          ),
        ),
      ]),
      EntityId: v.intersect([
        WorkMailIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the user, group, or resource for which to list mailbox permissions.',
          ),
        ),
      ]),
    }),
  )
  .output(ListMailboxPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
