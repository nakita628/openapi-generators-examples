import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CustomFieldSchema, SelfLinkSchema } from '../components'

const t = initTRPC.create()

export const customFieldsRouter = t.router({
  getCustomFieldsResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.Literals([
            'customers',
            'payment-instruments',
            'subscriptions',
            'transactions',
            'websites',
            'products',
            'plans',
            'bump-offers',
          ]),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(CustomFieldSchema).annotate({ description: 'The list of custom fields.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsResourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.Literals([
            'customers',
            'payment-instruments',
            'subscriptions',
            'transactions',
            'websites',
            'products',
            'plans',
            'bump-offers',
          ]),
          name: Schema.String.check(
            Schema.isPattern(/^[\w-]+$/),
            Schema.makeFilter((input) => [...input].length <= 60, {
              expected: 'a string of at most 60 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsResourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.Literals([
            'customers',
            'payment-instruments',
            'subscriptions',
            'transactions',
            'websites',
            'products',
            'plans',
            'bump-offers',
          ]),
          name: Schema.String.check(
            Schema.isPattern(/^[\w-]+$/),
            Schema.makeFilter((input) => [...input].length <= 60, {
              expected: 'a string of at most 60 characters',
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Array(SelfLinkSchema)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'The links related to resource.', readOnly: true }),
          ),
          additionalSchema: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The custom field description.' }),
          ),
          type: Schema.Literals([
            'array',
            'boolean',
            'datetime',
            'integer',
            'number',
            'string',
            'monetary',
          ]).annotate({
            description:
              'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
