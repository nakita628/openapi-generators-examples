import { os } from '@orpc/server'
import * as z from 'zod'
import { ExtensionSchemaSchema, PaginationSchema } from '../components'

export const getExtensionSchemas = os
  .route({
    method: 'GET',
    path: '/extension_schemas',
    tags: ['Extension Schemas'],
    summary: 'List extension schemas',
    description:
      'List all extension schemas.\n\nA PagerDuty extension vendor represents a specific type of outbound extension such as Generic Webhook, Slack, ServiceNow.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extension-schemas)\n\nScoped OAuth requires: `extension_schemas.read`\n',
    successDescription: 'A paginated array of extension schemas.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ extension_schemas: z.array(ExtensionSchemaSchema) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtensionSchemasId = os
  .route({
    method: 'GET',
    path: '/extension_schemas/{id}',
    tags: ['Extension Schemas'],
    summary: 'Get an extension vendor',
    description:
      'Get details about one specific extension vendor.\n\nA PagerDuty extension vendor represents a specific type of outbound extension such as Generic Webhook, Slack, ServiceNow.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extension-schemas)\n\nScoped OAuth requires: `extension_schemas.read`\n',
    successDescription: 'The extension vendor requested',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ extension_schema: ExtensionSchemaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
