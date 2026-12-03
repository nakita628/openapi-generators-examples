import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiLogSchema, ApiLogsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const apiLogsRouter = t.router({
  getApiLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-09'] }),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-09'] }),
          ),
          'http_methods[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['post', 'put', 'patch', 'delete'])).annotate({
              jsonSchemaExamples: [['post', 'put']],
            }),
          ),
          'http_statuses[]': Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Literals(['succeeded', 'failed']),
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(100),
                  Schema.isLessThanOrEqualTo(599),
                ),
              ]),
            ).annotate({ jsonSchemaExamples: [['failed', 'succeeded', 404]] }),
          ),
          api_version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['v1'] })),
          'request_paths[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['/api/v1/billable_metrics', '*billable_metrics*']],
            }),
          ),
          'clients[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Lago Ruby v1.26.0']] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiLogsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.String.annotate({
            jsonSchemaExamples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
