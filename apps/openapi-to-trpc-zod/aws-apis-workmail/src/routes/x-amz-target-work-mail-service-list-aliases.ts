import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListAliasesResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListAliasesRouter = t.router({
  postXAmzTargetWorkMailServiceListAliases: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier for the organization under which the entity exists.',
            }),
        ),
        EntityId: z.intersection(
          WorkMailIdentifierSchema,
          z
            .any()
            .meta({ description: 'The identifier for the entity for which to list the aliases.' }),
        ),
      }),
    )
    .output(ListAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
