import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderExecutionModeEnumSchema, OrderSchema, OrdersPaginatedSchema } from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrders: t.procedure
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
            Schema.Array(Schema.Literals(['created', 'executed', 'failed'])),
          ),
          'order_type[]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['subscription_creation', 'subscription_amendment', 'one_off']),
            ),
          ),
          'execution_mode[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['execute_in_lago', 'order_only'])),
          ),
          'customer_id[]': Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              jsonSchemaExamples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
            }),
          ),
          'number[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['OR-2026-0001', 'OR-2026-0002']],
            }),
          ),
          'order_form_number[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['OF-2026-0001']] }),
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
            Schema.String.annotate({ jsonSchemaExamples: ['OR-2026'] }),
          ),
          executed_at_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-01T00:00:00Z'] }),
          ),
          executed_at_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-12-31T23:59:59Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersLagoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersLagoIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          order: Schema.optionalKey(
            Schema.Struct({
              execution_mode: Schema.optionalKey(
                OrderExecutionModeEnumSchema.annotate({
                  description:
                    'How the order is carried out. It is only persisted when it differs from the mode already stored on the order, so restating the current mode never fails. Changing the mode of an order that has already been executed is rejected.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
