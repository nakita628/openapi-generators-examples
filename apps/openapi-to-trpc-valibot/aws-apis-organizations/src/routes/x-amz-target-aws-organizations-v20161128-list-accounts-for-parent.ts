import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAccountsForParentResponseSchema, ParentIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListAccountsForParentRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListAccountsForParent: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ParentId: v.intersect([
          ParentIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier (ID) for the parent root or organization unit (OU) whose accounts you want to list.',
            ),
          ),
        ]),
      }),
    )
    .output(ListAccountsForParentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
