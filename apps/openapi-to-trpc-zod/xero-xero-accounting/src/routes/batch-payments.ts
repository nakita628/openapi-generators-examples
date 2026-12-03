import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchPaymentDeleteSchema,
  BatchPaymentSchema,
  BatchPaymentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

const t = initTRPC.create()

export const BatchPaymentsRouter = t.router({
  getBatchPayments: t.procedure
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
    .output(BatchPaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBatchPayments: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        BatchPayments: z.array(BatchPaymentSchema).exactOptional(),
      }),
    )
    .output(BatchPaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchPayments: t.procedure
    .input(BatchPaymentDeleteSchema)
    .output(BatchPaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchPaymentsBatchPaymentID: t.procedure
    .input(z.object({ BatchPaymentID: z.uuid() }))
    .output(BatchPaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchPaymentsBatchPaymentID: t.procedure
    .input(
      z.object({
        BatchPaymentID: z.uuid(),
        Status: z
          .string()
          .default('DELETED')
          .meta({ description: 'The status of the batch payment.' }),
      }),
    )
    .output(BatchPaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchPaymentsBatchPaymentIDHistory: t.procedure
    .input(z.object({ BatchPaymentID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBatchPaymentsBatchPaymentIDHistory: t.procedure
    .input(
      z.object({
        BatchPaymentID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
