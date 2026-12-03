import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      includeCollections: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      excludeCollections: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: SchemaSchema })))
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
  .input(v.partial(v.object({ data: DiffSchema })))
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
    v.object({
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      mode: v.optional(v.optional(v.picklist(['merge', 'mirror']), 'mirror')),
      data: v.optional(SchemaSchema),
    }),
  )
  .output(v.partial(v.object({ data: DiffSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
