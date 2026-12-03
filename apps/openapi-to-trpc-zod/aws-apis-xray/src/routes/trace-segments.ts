import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PutTraceSegmentsResultSchema, TraceSegmentDocumentSchema } from '../components'

const t = initTRPC.create()

export const TraceSegmentsRouter = t.router({
  postTraceSegments: t.procedure
    .input(
      z.object({
        TraceSegmentDocuments: z
          .array(TraceSegmentDocumentSchema)
          .meta({
            description:
              'A string containing a JSON document defining one or more segments or subsegments.',
          }),
      }),
    )
    .output(PutTraceSegmentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
