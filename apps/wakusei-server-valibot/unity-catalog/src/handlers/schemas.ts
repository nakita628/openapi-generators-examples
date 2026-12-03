import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      catalog_name: v.string(),
      max_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(1000),
        ),
      ),
      page_token: v.optional(v.string()),
      include_browse: v.optional(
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
    v.object({
      full_name: v.string(),
      include_browse: v.optional(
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
  .input(
    v.object({
      full_name: v.string(),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      full_name: v.string(),
      owner: v.optional(
        v.pipe(
          v.string(),
          v.description('Username of the new owner. The user must already exist.'),
        ),
      ),
      comment: v.optional(
        v.pipe(v.string(), v.description('User-provided free-form text description.')),
      ),
      properties: v.optional(SecurablePropertiesMapSchema),
      new_name: v.optional(v.pipe(v.string(), v.description('New name for the schema.'))),
    }),
  )
  .output(SchemaInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
