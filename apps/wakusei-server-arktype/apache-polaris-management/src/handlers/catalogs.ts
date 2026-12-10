import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogRoleSchema,
  CatalogRolesSchema,
  CatalogSchema,
  CatalogsSchema,
  CreateCatalogRequestSchema,
  GrantResourceSchema,
  GrantResourcesSchema,
  PrincipalRolesSchema,
  StorageConfigInfoSchema,
} from '../components'

export const getCatalogs = os
  .route({
    method: 'GET',
    path: '/catalogs',
    description: 'List all catalogs in this polaris service',
    successDescription: 'List of catalogs in the polaris service',
  })
  .output(CatalogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogs = os
  .route({
    method: 'POST',
    path: '/catalogs',
    description: 'Add a new Catalog',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateCatalogRequestSchema)
  .output(CatalogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsCatalogName = os
  .route({
    method: 'GET',
    path: '/catalogs/{catalogName}',
    description: 'Get the details of a catalog',
    successDescription: 'The catalog details',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(CatalogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCatalogsCatalogName = os
  .route({
    method: 'PUT',
    path: '/catalogs/{catalogName}',
    description: 'Update an existing catalog',
    successDescription: 'The catalog details',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'currentEntityVersion?': type('number.integer').describe(
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      ),
      'properties?': type(type({ '[string]': 'string' }))
        .or('null')
        .describe(
          'If omitted or null, the catalog properties remain unchanged. Otherwise this map replaces the current catalog properties, so an empty map clears them.',
        ),
      'storageConfigInfo?': StorageConfigInfoSchema,
    }),
  )
  .output(CatalogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCatalogsCatalogName = os
  .route({
    method: 'DELETE',
    path: '/catalogs/{catalogName}',
    description: 'Delete an existing catalog. The catalog must be empty.',
    successStatus: 204,
    successDescription: 'Success, no content',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsCatalogNameCatalogRoles = os
  .route({
    method: 'GET',
    path: '/catalogs/{catalogName}/catalog-roles',
    description: 'List existing roles in the catalog',
    successDescription: 'The list of roles that exist in this catalog',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(CatalogRolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsCatalogNameCatalogRoles = os
  .route({
    method: 'POST',
    path: '/catalogs/{catalogName}/catalog-roles',
    description: 'Create a new role in the catalog',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      catalogRole: CatalogRoleSchema,
    }),
  )
  .output(CatalogRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsCatalogNameCatalogRolesCatalogRoleName = os
  .route({
    method: 'GET',
    path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}',
    description: 'Get the details of an existing role',
    successDescription: 'The specified role details',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      catalogRoleName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(CatalogRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCatalogsCatalogNameCatalogRolesCatalogRoleName = os
  .route({
    method: 'PUT',
    path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}',
    description: 'Update an existing role in the catalog',
    successDescription: 'The specified role details',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      catalogRoleName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      currentEntityVersion: type('number.integer').describe(
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      ),
      properties: type(type({ '[string]': 'string' }))
        .or('null')
        .describe(
          'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
        ),
    }),
  )
  .output(CatalogRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCatalogsCatalogNameCatalogRolesCatalogRoleName = os
  .route({
    method: 'DELETE',
    path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}',
    description:
      'Delete an existing role from the catalog. All associated grants will also be deleted',
    successStatus: 204,
    successDescription: 'Success, no content',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      catalogRoleName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRoles = os
  .route({
    method: 'GET',
    path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/principal-roles',
    description: 'List the PrincipalRoles to which the target catalog role has been assigned',
    successDescription:
      'List the PrincipalRoles to which the target catalog role has been assigned',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      catalogRoleName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(PrincipalRolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants = os
  .route({
    method: 'GET',
    path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
    description: 'List the grants the catalog role holds',
    successDescription: 'List of all grants given to the role in this catalog',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      catalogRoleName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(GrantResourcesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants = os
  .route({
    method: 'POST',
    path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
    description:
      'Delete a specific grant from the role. This may be a subset or a superset of the grants the role has. In case of a subset, the role will retain the grants not specified. If the `cascade` parameter is true, grant revocation will have a cascading effect - that is, if a principal has specific grants on a subresource, and grants are revoked on a parent resource, the grants present on the subresource will be revoked as well. By default, this behavior is disabled and grant revocation only affects the specified resource.',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      catalogRoleName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'cascade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      grant: GrantResourceSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants = os
  .route({
    method: 'PUT',
    path: '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
    description: 'Add a new grant to the catalog role',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    type({
      catalogName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      catalogRoleName: type('string')
        .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      grant: GrantResourceSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
