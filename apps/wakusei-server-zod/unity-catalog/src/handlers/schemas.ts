import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateSchemaSchema,
  ListSchemasResponseSchema,
  SchemaInfoSchema,
  SecurablePropertiesMapSchema,
} from '../components'

export const getSchemas = os
  .route({
    method: 'GET',
    path: '/schemas',
    tags: ['Schemas'],
    summary: 'List schemas',
    description:
      'Gets an array of schemas for a catalog.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
    successDescription: 'The schemas list was successfully retrieved.',
  })
  .input(
    z.object({
      catalog_name: z.string(),
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().max(1000),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
      include_browse: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(ListSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchemas = os
  .route({
    method: 'POST',
    path: '/schemas',
    tags: ['Schemas'],
    summary: 'Create a schema',
    description: 'Creates a new schema in the specified catalog.\n',
    successDescription: 'The new schema was successfully created.',
  })
  .input(CreateSchemaSchema)
  .output(SchemaInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemasFullName = os
  .route({
    method: 'GET',
    path: '/schemas/{full_name}',
    tags: ['Schemas'],
    summary: 'Get a schema',
    description: 'Gets the specified schema for a catalog.\n',
    successDescription: 'The schema was successfully retrieved.',
  })
  .input(
    z.object({
      full_name: z.string(),
      include_browse: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(SchemaInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSchemasFullName = os
  .route({
    method: 'DELETE',
    path: '/schemas/{full_name}',
    tags: ['Schemas'],
    summary: 'Delete a schema',
    description: 'Deletes the specified schema from the parent catalog.\n',
    successDescription: 'The schema was successfully deleted.',
  })
  .input(z.object({ full_name: z.string(), force: z.stringbool().exactOptional() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSchemasFullName = os
  .route({
    method: 'PATCH',
    path: '/schemas/{full_name}',
    tags: ['Schemas'],
    summary: 'Update a schema',
    description: 'Updates the specified schema.\n',
    successDescription: 'The schema was successfully updated.',
  })
  .input(
    z.object({
      full_name: z.string(),
      owner: z
        .string()
        .meta({ description: 'Username of the new owner. The user must already exist.' })
        .exactOptional(),
      comment: z
        .string()
        .meta({ description: 'User-provided free-form text description.' })
        .exactOptional(),
      properties: SecurablePropertiesMapSchema.exactOptional(),
      new_name: z.string().meta({ description: 'New name for the schema.' }).exactOptional(),
    }),
  )
  .output(SchemaInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
