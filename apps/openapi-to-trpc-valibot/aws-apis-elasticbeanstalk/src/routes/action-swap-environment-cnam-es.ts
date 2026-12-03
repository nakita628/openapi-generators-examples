import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSwapEnvironmentCNAMEsRouter = t.router({
  getActionSwapEnvironmentCNAMEs: t.procedure
    .input(
      v.object({
        SourceEnvironmentId: v.optional(v.string()),
        SourceEnvironmentName: v.optional(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        ),
        DestinationEnvironmentId: v.optional(v.string()),
        DestinationEnvironmentName: v.optional(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        ),
        Action: v.literal('SwapEnvironmentCNAMEs'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSwapEnvironmentCNAMEs: t.procedure
    .input(
      v.object({ Action: v.literal('SwapEnvironmentCNAMEs'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
