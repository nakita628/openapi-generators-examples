import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EnvImpactReportSchema } from '../components'

const t = initTRPC.create()

export const envImpactRouter = t.router({
  getEnvImpactPeriod: t.procedure
    .input(v.object({ period: v.string() }))
    .output(EnvImpactReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
