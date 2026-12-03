import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page_token: z.string().exactOptional(),
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().max(1000),
        )
        .exactOptional(),
      include_browse: z.stringbool().default(false).exactOptional(),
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
    z.object({ name: z.string(), include_browse: z.stringbool().default(false).exactOptional() }),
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
  .input(z.object({ name: z.string(), force: z.stringbool().exactOptional() }))
  .output(z.any())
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
    z.object({
      name: z.string(),
      owner: z
        .string()
        .meta({ description: 'Username of the new owner. The user must already exist.' })
        .exactOptional(),
      comment: z
        .string()
        .meta({ description: 'User-provided free-form text description.' })
        .exactOptional(),
      properties: SecurablePropertiesMapSchema.exactOptional(),
      new_name: z.string().meta({ description: 'New name for the catalog.' }).exactOptional(),
    }),
  )
  .output(CatalogInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
