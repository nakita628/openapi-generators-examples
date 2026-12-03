import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListMailboxPermissionsResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMailboxPermissionsRouter = t.router({
  postXAmzTargetWorkMailServiceListMailboxPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
