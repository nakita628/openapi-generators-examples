import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QuoteSchema, QuoteVersionsPaginatedSchema, QuotesPaginatedSchema } from '../components'

const t = initTRPC.create()

export const quotesRouter = t.router({
  getQuotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          'status[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['draft', 'approved', 'voided'])),
          ),
          'order_type[]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['subscription_creation', 'subscription_amendment', 'one_off']),
            ),
          ),
          'number[]': Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^QT-\d{4}-\d{4,}$/))).annotate({
              jsonSchemaExamples: [['QT-2026-0001', 'QT-2026-0002']],
            }),
          ),
          'owner_id[]': Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              jsonSchemaExamples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
            }),
          ),
          'external_customer_id[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['external_id_1234']] }),
          ),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-01'] }),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-12-31'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuotesPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesLagoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesLagoIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteVersionsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
