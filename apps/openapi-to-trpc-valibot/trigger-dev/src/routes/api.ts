import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(EventRequestSchema)
    .output(EventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Batches: t.procedure
    .input(CreateBatchRequestSchema)
    .output(CreateBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3BatchesBatchIdItems: t.procedure
    .input(v.object({ batchId: v.string() }))
    .output(StreamBatchItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
