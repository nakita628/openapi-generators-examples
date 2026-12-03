import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
      includeCollections: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      excludeCollections: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SchemaSchema.exactOptional() }))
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
  .input(z.object({ data: DiffSchema.exactOptional() }))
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
    z.object({
      force: z.stringbool().exactOptional(),
      mode: z.enum(['merge', 'mirror']).default('mirror').exactOptional(),
      data: SchemaSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: DiffSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
