import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AllocationSchema,
  AllocationsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PrepaymentsSchema,
} from '../components'

const t = initTRPC.create()

export const PrepaymentsRouter = t.router({
  getPrepayments: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
        unitdp: z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
        InvoiceNumbers: z.array(z.string()).exactOptional(),
        References: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PrepaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrepaymentsPrepaymentID: t.procedure
    .input(z.object({ PrepaymentID: z.uuid() }))
    .output(PrepaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrepaymentsPrepaymentIDAllocations: t.procedure
    .input(
      z.object({
        PrepaymentID: z.uuid(),
        summarizeErrors: z.boolean().default(false).exactOptional(),
        Allocations: z.array(AllocationSchema).exactOptional(),
      }),
    )
    .output(AllocationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrepaymentsPrepaymentIDAllocationsAllocationID: t.procedure
    .input(z.object({ PrepaymentID: z.uuid(), AllocationID: z.uuid() }))
    .output(AllocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrepaymentsPrepaymentIDHistory: t.procedure
    .input(z.object({ PrepaymentID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrepaymentsPrepaymentIDHistory: t.procedure
    .input(
      z.object({
        PrepaymentID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
