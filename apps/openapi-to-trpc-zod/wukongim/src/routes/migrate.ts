import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const migrateRouter = t.router({
  getMigrateResult: t.procedure
    .output(
      z.object({
        status: z.string().meta({ description: 'Migration status' }).exactOptional(),
        message: z.string().meta({ description: 'Migration message' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
