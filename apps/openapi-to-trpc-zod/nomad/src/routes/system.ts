import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const systemRouter = t.router({
  putSystemGc: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSystemReconcileSummaries: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
