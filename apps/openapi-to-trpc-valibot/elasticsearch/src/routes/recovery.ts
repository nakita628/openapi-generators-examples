import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IndicesRecoveryRecoveryStatusSchema, TypesExpandWildcardsSchema } from '../components'

const t = initTRPC.create()

export const recoveryRouter = t.router({
  getRecovery: t.procedure
    .input(
      v.object({
        active_only: v.optional(v.boolean(), false),
        detailed: v.optional(v.boolean(), false),
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
      }),
    )
    .output(v.record(v.string(), IndicesRecoveryRecoveryStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
