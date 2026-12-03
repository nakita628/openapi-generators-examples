import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const chartRouter = t.router({
  getChart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chart: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          format: Schema.optionalKey(Schema.String),
          backgroundColor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backgroundColor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The background color of the chart.' }),
          ),
          chart: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The chart configuration in JSON format.' }),
          ),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
            }),
          ),
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The height of the chart in pixels.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The width of the chart in pixels.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
