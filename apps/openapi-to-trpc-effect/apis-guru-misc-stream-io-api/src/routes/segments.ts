import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateSegmentRequestSchema,
  CreateSegmentResponseSchema,
  DeleteSegmentResponseSchema,
  QuerySegmentsResponseSchema,
  UpdateSegmentRequestSchema,
  UpdateSegmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .output(Schema.toStandardSchemaV1(QuerySegmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSegments: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSegmentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSegmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSegmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSegmentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSegmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSegmentsId: t.procedure
    .output(Schema.toStandardSchemaV1(DeleteSegmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
