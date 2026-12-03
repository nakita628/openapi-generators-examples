import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      catalog_name: type('string'),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        ),
      'page_token?': type('string'),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      full_name: type('string'),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      full_name: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown'))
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
    type({
      full_name: type('string'),
      'owner?': type('string').describe('Username of the new owner. The user must already exist.'),
      'comment?': type('string').describe('User-provided free-form text description.'),
      'properties?': SecurablePropertiesMapSchema,
      'new_name?': type('string').describe('New name for the schema.'),
    }),
  )
  .output(SchemaInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
