import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutTraceSegmentsResultSchema, TraceSegmentDocumentSchema } from '../components'

const t = initTRPC.create()

export const TraceSegmentsRouter = t.router({
  postTraceSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TraceSegmentDocuments: Schema.Array(TraceSegmentDocumentSchema).annotate({
            description:
              'A string containing a JSON document defining one or more segments or subsegments.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutTraceSegmentsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
