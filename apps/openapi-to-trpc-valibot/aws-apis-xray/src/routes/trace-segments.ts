import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PutTraceSegmentsResultSchema, TraceSegmentDocumentSchema } from '../components'

const t = initTRPC.create()

export const TraceSegmentsRouter = t.router({
  postTraceSegments: t.procedure
    .input(
      v.object({
        TraceSegmentDocuments: v.pipe(
          v.array(TraceSegmentDocumentSchema),
          v.description(
            'A string containing a JSON document defining one or more segments or subsegments.',
          ),
        ),
      }),
    )
    .output(PutTraceSegmentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
