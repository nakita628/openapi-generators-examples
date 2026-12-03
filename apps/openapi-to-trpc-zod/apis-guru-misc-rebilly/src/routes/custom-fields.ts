import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomFieldSchema, SelfLinkSchema } from '../components'

const t = initTRPC.create()

export const customFieldsRouter = t.router({
  getCustomFieldsResource: t.procedure
    .input(
      z.object({
        resource: z.enum([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(CustomFieldSchema).meta({ description: 'The list of custom fields.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsResourceName: t.procedure
    .input(
      z.object({
        resource: z.enum([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        name: z
          .string()
          .regex(/^[\w-]+$/)
          .max(60),
      }),
    )
    .output(CustomFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsResourceName: t.procedure
    .input(
      z.object({
        resource: z.enum([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        name: z
          .string()
          .regex(/^[\w-]+$/)
          .max(60),
        _links: z
          .array(SelfLinkSchema)
          .min(1)
          .meta({ description: 'The links related to resource.', readOnly: true })
          .exactOptional(),
        additionalSchema: z
          .any()
          .meta({
            description:
              'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The custom field description.' })
          .exactOptional(),
        type: z
          .enum(['array', 'boolean', 'datetime', 'integer', 'number', 'string', 'monetary'])
          .meta({
            description:
              'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
          }),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
