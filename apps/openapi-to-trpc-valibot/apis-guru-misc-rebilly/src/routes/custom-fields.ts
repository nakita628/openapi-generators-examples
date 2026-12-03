import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomFieldSchema, SelfLinkSchema } from '../components'

const t = initTRPC.create()

export const customFieldsRouter = t.router({
  getCustomFieldsResource: t.procedure
    .input(
      v.object({
        resource: v.picklist([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(v.pipe(v.array(CustomFieldSchema), v.description('The list of custom fields.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsResourceName: t.procedure
    .input(
      v.object({
        resource: v.picklist([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        name: v.pipe(v.string(), v.regex(/^[\w-]+$/), v.maxCodePoints(60)),
      }),
    )
    .output(CustomFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsResourceName: t.procedure
    .input(
      v.object({
        resource: v.picklist([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        name: v.pipe(v.string(), v.regex(/^[\w-]+$/), v.maxCodePoints(60)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        additionalSchema: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('The custom field description.'))),
        type: v.pipe(
          v.picklist(['array', 'boolean', 'datetime', 'integer', 'number', 'string', 'monetary']),
          v.description(
            'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
          ),
        ),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
