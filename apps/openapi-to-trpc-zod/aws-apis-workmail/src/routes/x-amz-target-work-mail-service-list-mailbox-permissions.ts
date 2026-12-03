import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListMailboxPermissionsResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMailboxPermissionsRouter = t.router({
  postXAmzTargetWorkMailServiceListMailboxPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
