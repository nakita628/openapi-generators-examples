import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CatalogInfoSchema,
  CreateCatalogSchema,
  ListCatalogsResponseSchema,
  SecurablePropertiesMapSchema,
} from '../components'

export const getCatalogs = os
  .route({
    method: 'GET',
    path: '/catalogs',
    tags: ['Catalogs'],
    summary: 'List catalogs',
    description:
      'Lists the available catalogs. There is no guarantee of a specific ordering of the elements in the list.\n',
    successDescription: 'The catalog list was successfully retrieved.',
  })
  .input(
    v.object({
      page_token: v.optional(v.string()),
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
  .output(ListCatalogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogs = os
  .route({
    method: 'POST',
    path: '/catalogs',
    tags: ['Catalogs'],
    summary: 'Create a catalog',
    description: 'Creates a new catalog instance.\n',
    successDescription: 'The new catalog was successfully created.',
  })
  .input(CreateCatalogSchema)
  .output(CatalogInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsName = os
  .route({
    method: 'GET',
    path: '/catalogs/{name}',
    tags: ['Catalogs'],
    summary: 'Get a catalog',
    description: 'Gets the specified catalog.\n',
    successDescription: 'The catalog was successfully retrieved.',
  })
  .input(
    v.object({
      name: v.string(),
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
  .output(CatalogInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCatalogsName = os
  .route({
    method: 'DELETE',
    path: '/catalogs/{name}',
    tags: ['Catalogs'],
    summary: 'Delete a catalog',
    description: 'Deletes the catalog that matches the supplied name.\n',
    successDescription: 'The catalog was successfully deleted.',
  })
  .input(
    v.object({
      name: v.string(),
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

export const patchCatalogsName = os
  .route({
    method: 'PATCH',
    path: '/catalogs/{name}',
    tags: ['Catalogs'],
    summary: 'Update a catalog',
    description: 'Updates the catalog that matches the supplied name.\n',
    successDescription: 'The catalog was successfully updated.',
  })
  .input(
    v.object({
      name: v.string(),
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
      new_name: v.optional(v.pipe(v.string(), v.description('New name for the catalog.'))),
    }),
  )
  .output(CatalogInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
