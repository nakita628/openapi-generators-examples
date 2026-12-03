import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      project: z.string().exactOptional(),
      workspace: z.string().exactOptional(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(CustomTypeResponseSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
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
    z.object({
      custom_type_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CustomTypeResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
