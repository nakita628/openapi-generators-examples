import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CustomFieldConfigSchema } from '../components'

const t = initTRPC.create()

export const customFieldConfigsRouter = t.router({
  getCustomFieldConfigsRetrieve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_type: Schema.Literals([
            'customer',
            'subscription',
            'plan',
            'addon',
            'invoice',
            'credit_note',
            'item_family',
            'plan_item',
            'addon_item',
            'charge_item',
            'plan_price',
            'addon_price',
            'charge_price',
            'coupon',
            'quote',
          ]).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          api_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_field_config: CustomFieldConfigSchema.annotate({
            description: 'Resource object representing custom_field_config.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          entity_type: Schema.optionalKey(
            Schema.Literals([
              'customer',
              'subscription',
              'plan',
              'addon',
              'invoice',
              'credit_note',
              'item_family',
              'plan_item',
              'addon_item',
              'charge_item',
              'plan_price',
              'addon_price',
              'charge_price',
              'coupon',
              'quote',
            ]).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              custom_field_config: CustomFieldConfigSchema.annotate({
                description: 'Resource object representing custom_field_config',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
