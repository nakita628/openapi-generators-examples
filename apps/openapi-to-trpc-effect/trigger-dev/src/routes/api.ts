import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateBatchRequestSchema,
  CreateBatchResponseSchema,
  EventRequestSchema,
  EventResponseSchema,
  StreamBatchItemsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1Events: t.procedure
    .input(Schema.toStandardSchemaV1(EventRequestSchema))
    .output(Schema.toStandardSchemaV1(EventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Batches: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBatchRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3BatchesBatchIdItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ batchId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StreamBatchItemsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
