import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CommonStringOrStringArraySchema, IndicesRecoveryRecoveryStatusSchema } from '../components'

const t = initTRPC.create()

export const recoveryRouter = t.router({
  getRecovery: t.procedure
    .input(
      v.object({
        active_only: v.optional(v.boolean(), false),
        detailed: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.record(v.string(), IndicesRecoveryRecoveryStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
