import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomTypeResponseSchema, NextPageSchema } from '../components'

export const getCustomTypes = os
  .route({
    method: 'GET',
    path: '/custom_types',
    tags: ['Custom types'],
    summary: 'Get all custom types associated with an object',
    description:
      '<b>Required scope: </b><code>custom_types:read</code>\n\nReturns a list of all of the custom types associated with an object. Exactly one of `project` or `workspace` must be provided as a query parameter. When `workspace` is provided, all custom types in the workspace are listed, including types created by Asana products. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
    successDescription: 'Successfully retrieved custom types',
  })
  .input(
    type({
      'project?': type('string'),
      'workspace?': type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'asana_created_type_identifier' | 'name' | 'offset' | 'path' | 'status_options' | 'status_options.color' | 'status_options.completion_state' | 'status_options.enabled' | 'status_options.name' | 'uri'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': type(CustomTypeResponseSchema).array(), 'next_page?': NextPageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomTypesCustomTypeGid = os
  .route({
    method: 'GET',
    path: '/custom_types/{custom_type_gid}',
    tags: ['Custom types'],
    summary: 'Get a custom type',
    description:
      '<b>Required scope: </b><code>custom_types:read</code>\n\nReturns the complete custom type record for a single custom type.',
    successDescription: 'Successfully retrieved the requested custom type.',
  })
  .input(
    type({
      custom_type_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'asana_created_type_identifier' | 'name' | 'status_options' | 'status_options.color' | 'status_options.completion_state' | 'status_options.enabled' | 'status_options.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': CustomTypeResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
