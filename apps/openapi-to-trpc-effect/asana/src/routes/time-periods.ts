import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NextPageSchema, TimePeriodBaseSchema, TimePeriodCompactSchema } from '../components'

const t = initTRPC.create()

export const timePeriodsRouter = t.router({
  getTimePeriodsTimePeriodGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_period_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'display_name',
                'end_on',
                'parent',
                'parent.display_name',
                'parent.end_on',
                'parent.period',
                'parent.start_on',
                'period',
                'start_on',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TimePeriodBaseSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimePeriods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          start_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          workspace: Schema.String,
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'display_name',
                'end_on',
                'offset',
                'parent',
                'parent.display_name',
                'parent.end_on',
                'parent.period',
                'parent.start_on',
                'path',
                'period',
                'start_on',
                'uri',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(TimePeriodCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
