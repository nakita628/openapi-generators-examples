import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExpressionSchema, SelectResourceConfigResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceSelectResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceSelectResourceConfig: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Expression: v.intersect([
          ExpressionSchema,
          v.pipe(v.any(), v.description('The SQL query <code>SELECT</code> command.')),
        ]),
      }),
    )
    .output(SelectResourceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
