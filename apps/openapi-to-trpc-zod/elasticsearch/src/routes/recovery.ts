import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IndicesRecoveryRecoveryStatusSchema, TypesExpandWildcardsSchema } from '../components'

const t = initTRPC.create()

export const recoveryRouter = t.router({
  getRecovery: t.procedure
    .input(
      z.object({
        active_only: z.boolean().default(false).exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesRecoveryRecoveryStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
