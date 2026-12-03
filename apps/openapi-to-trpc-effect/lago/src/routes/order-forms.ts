import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OrderExecutionModeEnumSchema,
  OrderFormSchema,
  OrderFormsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const orderFormsRouter = t.router({
  getOrderForms: t.procedure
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
            Schema.Array(Schema.Literals(['generated', 'signed', 'expired', 'voided'])),
          ),
          'customer_id[]': Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              jsonSchemaExamples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
            }),
          ),
          'number[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['OF-2026-0001', 'OF-2026-0002']],
            }),
          ),
          'quote_number[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['QT-2026-0001']] }),
          ),
          'owner_id[]': Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              jsonSchemaExamples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
            }),
          ),
          search_term: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['OF-2026'] }),
          ),
          created_at_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-01T00:00:00Z'] }),
          ),
          created_at_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-12-31T23:59:59Z'] }),
          ),
          expires_at_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-01T00:00:00Z'] }),
          ),
          expires_at_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-12-31T23:59:59Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderFormsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrderFormsLagoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderFormSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrderFormsLagoIdMarkAsSigned: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          order_form: Schema.optionalKey(
            Schema.Struct({
              signed_document: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The document signed by the customer, as a base64 data URI (`data:<content_type>;base64,<data>`). Accepted content types are `application/pdf`, `image/jpeg` and `image/png`, for a maximum of 10 MB. Once attached, it is exposed as `signed_document_url` on the order form.',
                  jsonSchemaExamples: ['data:application/pdf;base64,JVBERi0xLjQKJcfs...'],
                }),
              ),
              execution_mode: Schema.optionalKey(
                OrderExecutionModeEnumSchema.annotate({
                  description:
                    'How the order created from the order form is carried out. It becomes mandatory as soon as `execute_at` is provided.',
                }),
              ),
              execute_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The date and time in UTC (ISO 8601) when Lago executes the order created from the order form. It must be in the future, requires `execution_mode` to be set, and must fall strictly before the day the quoted deal stops being executable, otherwise signing is rejected with a `422`. When it is omitted, the order is created but not scheduled, and waits to be executed on demand.',
                  jsonSchemaExamples: ['2026-07-01T00:00:00Z'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderFormSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrderFormsLagoIdVoid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderFormSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
