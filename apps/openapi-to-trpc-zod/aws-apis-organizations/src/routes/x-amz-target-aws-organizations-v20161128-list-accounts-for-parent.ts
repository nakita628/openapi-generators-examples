import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAccountsForParentResponseSchema, ParentIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListAccountsForParentRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListAccountsForParent: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ParentId: z.intersection(
          ParentIdSchema,
          z
            .any()
            .meta({
              description:
                'The unique identifier (ID) for the parent root or organization unit (OU) whose accounts you want to list.',
            }),
        ),
      }),
    )
    .output(ListAccountsForParentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
