import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      project: v.optional(v.string()),
      workspace: v.optional(v.string()),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'asana_created_type_identifier',
              'name',
              'offset',
              'path',
              'status_options',
              'status_options.color',
              'status_options.completion_state',
              'status_options.enabled',
              'status_options.name',
              'uri',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(CustomTypeResponseSchema), next_page: NextPageSchema })),
  )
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
    v.object({
      custom_type_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'asana_created_type_identifier',
              'name',
              'status_options',
              'status_options.color',
              'status_options.completion_state',
              'status_options.enabled',
              'status_options.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: CustomTypeResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
