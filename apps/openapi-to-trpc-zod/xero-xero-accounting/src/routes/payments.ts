import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  PaymentSchema,
  PaymentsSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const PaymentsRouter = t.router({
  getPayments: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
      }),
    )
    .output(PaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPayments: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Payments: z.array(PaymentSchema).exactOptional(),
      }),
    )
    .output(PaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayments: t.procedure
    .input(PaymentSchema)
    .output(PaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsPaymentID: t.procedure
    .input(z.object({ PaymentID: z.uuid() }))
    .output(PaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentID: t.procedure
    .input(
      z.object({
        PaymentID: z.uuid(),
        Status: z.string().default('DELETED').meta({ description: 'The status of the payment.' }),
      }),
    )
    .output(PaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsPaymentIDHistory: t.procedure
    .input(z.object({ PaymentID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentsPaymentIDHistory: t.procedure
    .input(
      z.object({
        PaymentID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
