import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.object({ extension_schemas: v.array(ExtensionSchemaSchema) }),
    ]),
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ extension_schema: ExtensionSchemaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
