import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EnvImpactReportSchema } from '../components'

const t = initTRPC.create()

export const envImpactRouter = t.router({
  getEnvImpactPeriod: t.procedure
    .input(z.object({ period: z.string() }))
    .output(EnvImpactReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
