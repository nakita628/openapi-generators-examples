import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const systemRouter = t.router({
  putSystemGc: t.procedure
    .input(
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSystemReconcileSummaries: t.procedure
    .input(
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
