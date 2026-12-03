import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(PaginationSchema).and(type({ extension_schemas: type(ExtensionSchemaSchema).array() })),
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
  .input(type({ id: type('string') }))
  .output(type({ extension_schema: ExtensionSchemaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
