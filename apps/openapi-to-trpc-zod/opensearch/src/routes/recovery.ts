import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommonStringOrStringArraySchema, IndicesRecoveryRecoveryStatusSchema } from '../components'

const t = initTRPC.create()

export const recoveryRouter = t.router({
  getRecovery: t.procedure
    .input(
      z.object({
        active_only: z.boolean().default(false).exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesRecoveryRecoveryStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
