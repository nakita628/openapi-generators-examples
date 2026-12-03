import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSwapEnvironmentCNAMEsRouter = t.router({
  getActionSwapEnvironmentCNAMEs: t.procedure
    .input(
      z.object({
        SourceEnvironmentId: z.string().exactOptional(),
        SourceEnvironmentName: z.string().min(4).max(40).exactOptional(),
        DestinationEnvironmentId: z.string().exactOptional(),
        DestinationEnvironmentName: z.string().min(4).max(40).exactOptional(),
        Action: z.literal('SwapEnvironmentCNAMEs'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSwapEnvironmentCNAMEs: t.procedure
    .input(
      z.object({ Action: z.literal('SwapEnvironmentCNAMEs'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
