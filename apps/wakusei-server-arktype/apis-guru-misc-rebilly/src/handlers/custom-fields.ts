import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomFieldSchema, SelfLinkSchema } from '../components'

export const getCustomFieldsResource = os
  .route({
    method: 'GET',
    path: '/custom-fields/{resource}',
    tags: ['Custom Fields'],
    summary: 'Retrieve Custom Fields',
    description: 'Retrieve a schema of Custom Fields for the given resource type.\n',
    successDescription: 'A schema of Custom Fields was retrieved successfully.',
  })
  .input(
    type({
      resource: type(
        "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(CustomFieldSchema).array().describe('The list of custom fields.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomFieldsResourceName = os
  .route({
    method: 'GET',
    path: '/custom-fields/{resource}/{name}',
    tags: ['Custom Fields'],
    summary: 'Retrieve a Custom Field',
    description: 'Retrieve a schema of the given Custom Field for the given resource type.\n',
    successDescription: 'A schema of the Custom Field was retrieved successfully.',
  })
  .input(
    type({
      resource: type(
        "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
      ),
      name: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
    }),
  )
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomFieldsResourceName = os
  .route({
    method: 'PUT',
    path: '/custom-fields/{resource}/{name}',
    tags: ['Custom Fields'],
    summary: 'Create or alter a Custom Field',
    description:
      'Create or alter a schema of the given Custom Field for the given resource. type.\n',
    successDescription: 'The Custom Field was updated.',
  })
  .input(
    type({
      resource: type(
        "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
      ),
      name: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
      '_links?': type(type(SelfLinkSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'additionalSchema?': type('unknown').describe(
        'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
      ),
      'description?': type('string').describe('The custom field description.'),
      type: type(
        "'array' | 'boolean' | 'datetime' | 'integer' | 'number' | 'string' | 'monetary'",
      ).describe(
        'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
      ),
    }),
  )
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
