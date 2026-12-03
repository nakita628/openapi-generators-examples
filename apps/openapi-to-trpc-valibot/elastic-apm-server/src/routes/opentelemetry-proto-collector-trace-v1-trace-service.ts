import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const opentelemetryProtoCollectorTraceV1TraceServiceRouter = t.router({
  postOpentelemetryProtoCollectorTraceV1TraceServiceExport: t.procedure
    .input(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
