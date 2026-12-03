import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DerivedHoldingSummaryResponseSchema,
  DerivedNetworthResponseSchema,
  DerivedTransactionSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const derivedRouter = t.router({
  getDerivedHoldingSummary: t.procedure
    .input(
      z.object({
        accountIds: z.string().exactOptional(),
        classificationType: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(DerivedHoldingSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDerivedNetworth: t.procedure
    .input(
      z.object({
        accountIds: z.string().exactOptional(),
        container: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        include: z.string().exactOptional(),
        interval: z.string().exactOptional(),
        skip: z.int32().exactOptional(),
        toDate: z.string().exactOptional(),
        top: z.int32().exactOptional(),
      }),
    )
    .output(DerivedNetworthResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDerivedTransactionSummary: t.procedure
    .input(
      z.object({
        accountId: z.string().exactOptional(),
        categoryId: z.string().exactOptional(),
        categoryType: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        groupBy: z.string(),
        include: z.string().exactOptional(),
        includeUserCategory: z.boolean().exactOptional(),
        interval: z.string().exactOptional(),
        toDate: z.string().exactOptional(),
      }),
    )
    .output(DerivedTransactionSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
