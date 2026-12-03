import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SegmentListSchema, SegmentSchema } from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_count: Schema.optionalKey(Schema.Boolean),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.String,
          include_count: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
