import { os } from '@orpc/server'
import * as z from 'zod'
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CustomFieldSchema).meta({ description: 'The list of custom fields.' }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
