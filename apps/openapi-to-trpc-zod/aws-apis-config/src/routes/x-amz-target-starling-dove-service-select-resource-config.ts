import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExpressionSchema, SelectResourceConfigResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceSelectResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceSelectResourceConfig: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Expression: z.intersection(
          ExpressionSchema,
          z.any().meta({ description: 'The SQL query <code>SELECT</code> command.' }),
        ),
      }),
    )
    .output(SelectResourceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
