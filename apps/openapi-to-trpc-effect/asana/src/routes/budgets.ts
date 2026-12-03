import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BudgetRequestSchema, BudgetResponseSchema, EmptyResponseSchema } from '../components'

const t = initTRPC.create()

export const budgetsRouter = t.router({
  getBudgets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ opt_pretty: Schema.optionalKey(Schema.Boolean), parent: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(BudgetResponseSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          data: Schema.optionalKey(BudgetRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BudgetResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budget_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BudgetResponseSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBudgetsBudgetGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budget_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ),
          ),
          data: Schema.optionalKey(BudgetRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BudgetResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBudgetsBudgetGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budget_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
