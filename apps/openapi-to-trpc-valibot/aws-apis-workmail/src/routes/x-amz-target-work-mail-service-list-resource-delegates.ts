import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListResourceDelegatesResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListResourceDelegatesRouter = t.router({
  postXAmzTargetWorkMailServiceListResourceDelegates: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OrganizationId: v.intersect([
          OrganizationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the organization that contains the resource for which delegates are listed.',
            ),
          ),
        ]),
        ResourceId: v.intersect([
          WorkMailIdentifierSchema,
          v.pipe(
            v.any(),
            v.description('The identifier for the resource whose delegates are listed.'),
          ),
        ]),
      }),
    )
    .output(ListResourceDelegatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
