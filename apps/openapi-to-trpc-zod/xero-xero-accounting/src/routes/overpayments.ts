import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AllocationSchema,
  AllocationsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  OverpaymentsSchema,
} from '../components'

const t = initTRPC.create()

export const OverpaymentsRouter = t.router({
  getOverpayments: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
        unitdp: z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
        References: z.array(z.string()).exactOptional(),
      }),
    )
    .output(OverpaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOverpaymentsOverpaymentID: t.procedure
    .input(z.object({ OverpaymentID: z.uuid() }))
    .output(OverpaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOverpaymentsOverpaymentIDAllocations: t.procedure
    .input(
      z.object({
        OverpaymentID: z.uuid(),
        summarizeErrors: z.boolean().default(false).exactOptional(),
        Allocations: z.array(AllocationSchema).exactOptional(),
      }),
    )
    .output(AllocationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOverpaymentsOverpaymentIDAllocationsAllocationID: t.procedure
    .input(z.object({ OverpaymentID: z.uuid(), AllocationID: z.uuid() }))
    .output(AllocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOverpaymentsOverpaymentIDHistory: t.procedure
    .input(z.object({ OverpaymentID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOverpaymentsOverpaymentIDHistory: t.procedure
    .input(
      z.object({
        OverpaymentID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
