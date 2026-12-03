import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const usageReportRouter = t.router({
  getUsageReport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                from: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Period Start Date', readOnly: true }),
                ),
                to: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Period End Date', readOnly: true }),
                ),
                product: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product', readOnly: true }),
                ),
                variable: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Variable', readOnly: true }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description', readOnly: true }),
                ),
                quantity: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Quantity', readOnly: true }),
                ),
                unit: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unit', readOnly: true }),
                ),
              }).annotate({ description: 'Usage' }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
