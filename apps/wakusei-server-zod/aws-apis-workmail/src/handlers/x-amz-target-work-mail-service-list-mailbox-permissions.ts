import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      OrganizationId: z.intersection(
        OrganizationIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the organization under which the user, group, or resource exists.',
          }),
      ),
      EntityId: z.intersection(
        WorkMailIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the user, group, or resource for which to list mailbox permissions.',
          }),
      ),
    }),
  )
  .output(ListMailboxPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
