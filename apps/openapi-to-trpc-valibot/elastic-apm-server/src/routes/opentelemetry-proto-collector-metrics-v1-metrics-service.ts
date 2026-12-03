import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const opentelemetryProtoCollectorMetricsV1MetricsServiceRouter = t.router({
  postOpentelemetryProtoCollectorMetricsV1MetricsServiceExport: t.procedure
    .input(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
