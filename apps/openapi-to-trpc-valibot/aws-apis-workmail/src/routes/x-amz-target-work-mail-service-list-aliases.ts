import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListAliasesResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListAliasesRouter = t.router({
  postXAmzTargetWorkMailServiceListAliases: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OrganizationId: v.intersect([
          OrganizationIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier for the organization under which the entity exists.'),
          ),
        ]),
        EntityId: v.intersect([
          WorkMailIdentifierSchema,
          v.pipe(
            v.any(),
            v.description('The identifier for the entity for which to list the aliases.'),
          ),
        ]),
      }),
    )
    .output(ListAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
