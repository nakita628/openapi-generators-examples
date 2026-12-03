import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BudgetRequestSchema, BudgetResponseSchema, EmptyResponseSchema } from '../components'

const t = initTRPC.create()

export const budgetsRouter = t.router({
  getBudgets: t.procedure
    .input(z.object({ opt_pretty: z.boolean().exactOptional(), parent: z.string() }))
    .output(z.object({ data: z.array(BudgetResponseSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgets: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        data: BudgetRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: BudgetResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetGid: t.procedure
    .input(
      z.object({
        budget_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'actual',
              'actual.billable_status_filter',
              'actual.units',
              'actual.value',
              'budget_type',
              'estimate',
              'estimate.billable_status_filter',
              'estimate.enabled',
              'estimate.source',
              'estimate.units',
              'estimate.value',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'total',
              'total.enabled',
              'total.units',
              'total.value',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: BudgetResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBudgetsBudgetGid: t.procedure
    .input(
      z.object({
        budget_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'actual',
              'actual.billable_status_filter',
              'actual.units',
              'actual.value',
              'budget_type',
              'estimate',
              'estimate.billable_status_filter',
              'estimate.enabled',
              'estimate.source',
              'estimate.units',
              'estimate.value',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'total',
              'total.enabled',
              'total.units',
              'total.value',
            ]),
          )
          .exactOptional(),
        data: BudgetRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: BudgetResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBudgetsBudgetGid: t.procedure
    .input(z.object({ budget_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
