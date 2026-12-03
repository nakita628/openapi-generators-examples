import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page_token?': type('string'),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        ),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      name: type('string'),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      name: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown'))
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
    type({
      name: type('string'),
      'owner?': type('string').describe('Username of the new owner. The user must already exist.'),
      'comment?': type('string').describe('User-provided free-form text description.'),
      'properties?': SecurablePropertiesMapSchema,
      'new_name?': type('string').describe('New name for the catalog.'),
    }),
  )
  .output(CatalogInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
