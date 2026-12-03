import { os } from '@orpc/server'
import { type } from 'arktype'
import { DiffSchema, SchemaSchema } from '../components'

export const getSchemaSnapshot = os
  .route({
    method: 'GET',
    path: '/schema/snapshot',
    tags: ['Schema'],
    summary: 'Retrieve Schema Snapshot',
    description: 'Retrieve the current schema. This endpoint is only available to admin users.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
      'includeCollections?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'excludeCollections?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': SchemaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchemaApply = os
  .route({
    method: 'POST',
    path: '/schema/apply',
    tags: ['Schema'],
    summary: 'Apply Schema Difference',
    description:
      "Update the instance's schema by passing the diff previously retrieved via `/schema/diff` endpoint in the JSON request body or a JSON/YAML file. This endpoint is only available to admin users.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ 'data?': DiffSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchemaDiff = os
  .route({
    method: 'POST',
    path: '/schema/diff',
    tags: ['Schema'],
    summary: 'Retrieve Schema Difference',
    description:
      "Compare the current instance's schema against the schema snapshot in JSON request body or a JSON/YAML file and retrieve the difference. This endpoint is only available to admin users.",
    successDescription: 'Successful request',
  })
  .input(
    type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mode?': type("'merge' | 'mirror'"),
      'data?': SchemaSchema,
    }),
  )
  .output(type({ 'data?': DiffSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
