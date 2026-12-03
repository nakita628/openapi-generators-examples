import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const opentelemetryProtoCollectorTraceV1TraceServiceRouter = t.router({
  postOpentelemetryProtoCollectorTraceV1TraceServiceExport: t.procedure
    .input(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
