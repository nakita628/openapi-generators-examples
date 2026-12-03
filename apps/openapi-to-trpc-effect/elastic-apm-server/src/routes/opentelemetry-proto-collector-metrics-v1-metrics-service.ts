import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const opentelemetryProtoCollectorMetricsV1MetricsServiceRouter = t.router({
  postOpentelemetryProtoCollectorMetricsV1MetricsServiceExport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
