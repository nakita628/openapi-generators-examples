import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DerivedHoldingSummaryResponseSchema,
  DerivedNetworthResponseSchema,
  DerivedTransactionSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const derivedRouter = t.router({
  getDerivedHoldingSummary: t.procedure
    .input(
      v.partial(
        v.object({ accountIds: v.string(), classificationType: v.string(), include: v.string() }),
      ),
    )
    .output(DerivedHoldingSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDerivedNetworth: t.procedure
    .input(
      v.partial(
        v.object({
          accountIds: v.string(),
          container: v.string(),
          fromDate: v.string(),
          include: v.string(),
          interval: v.string(),
          skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          toDate: v.string(),
          top: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(DerivedNetworthResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDerivedTransactionSummary: t.procedure
    .input(
      v.object({
        accountId: v.optional(v.string()),
        categoryId: v.optional(v.string()),
        categoryType: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        groupBy: v.string(),
        include: v.optional(v.string()),
        includeUserCategory: v.optional(v.boolean()),
        interval: v.optional(v.string()),
        toDate: v.optional(v.string()),
      }),
    )
    .output(DerivedTransactionSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
