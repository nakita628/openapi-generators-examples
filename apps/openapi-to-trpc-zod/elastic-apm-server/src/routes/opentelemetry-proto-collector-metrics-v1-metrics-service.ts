import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const opentelemetryProtoCollectorMetricsV1MetricsServiceRouter = t.router({
  postOpentelemetryProtoCollectorMetricsV1MetricsServiceExport: t.procedure
    .input(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
