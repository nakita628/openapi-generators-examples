import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CatalogRoleSchema,
  CatalogRolesSchema,
  CreatePrincipalRoleRequestSchema,
  PrincipalRoleSchema,
  PrincipalRolesSchema,
  PrincipalsSchema,
} from '../components'

export const getPrincipalRoles = os
  .route({
    method: 'GET',
    path: '/principal-roles',
    description: 'List the principal roles',
    successDescription: 'List of principal roles',
  })
  .output(PrincipalRolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrincipalRoles = os
  .route({
    method: 'POST',
    path: '/principal-roles',
    description: 'Create a principal role',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreatePrincipalRoleRequestSchema)
  .output(PrincipalRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrincipalRolesPrincipalRoleName = os
  .route({
    method: 'GET',
    path: '/principal-roles/{principalRoleName}',
    description: 'Get the principal role details',
    successDescription: 'The requested principal role',
  })
  .input(
    v.object({
      principalRoleName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    }),
  )
  .output(PrincipalRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPrincipalRolesPrincipalRoleName = os
  .route({
    method: 'PUT',
    path: '/principal-roles/{principalRoleName}',
    description: 'Update an existing principalRole',
    successDescription: 'The updated principal role',
  })
  .input(
    v.object({
      principalRoleName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      currentEntityVersion: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
        ),
      ),
      properties: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description(
          'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
        ),
      ),
    }),
  )
  .output(PrincipalRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrincipalRolesPrincipalRoleName = os
  .route({
    method: 'DELETE',
    path: '/principal-roles/{principalRoleName}',
    description: 'Remove a principal role from polaris',
    successStatus: 204,
    successDescription: 'Success, no content',
  })
  .input(
    v.object({
      principalRoleName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrincipalRolesPrincipalRoleNamePrincipals = os
  .route({
    method: 'GET',
    path: '/principal-roles/{principalRoleName}/principals',
    description: 'List the Principals to whom the target principal role has been assigned',
    successDescription: 'List the Principals to whom the target principal role has been assigned',
  })
  .input(
    v.object({
      principalRoleName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    }),
  )
  .output(PrincipalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName = os
  .route({
    method: 'GET',
    path: '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}',
    description: 'Get the catalog roles mapped to the principal role',
    successDescription: 'The list of catalog roles mapped to the principal role',
  })
  .input(
    v.object({
      principalRoleName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      catalogName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    }),
  )
  .output(CatalogRolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName = os
  .route({
    method: 'PUT',
    path: '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}',
    description: 'Assign a catalog role to a principal role',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      principalRoleName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      catalogName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      catalogRole: CatalogRoleSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleName = os
  .route({
    method: 'DELETE',
    path: '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}/{catalogRoleName}',
    description: 'Remove a catalog role from a principal role',
    successStatus: 204,
    successDescription: 'Success, no content',
  })
  .input(
    v.object({
      principalRoleName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      catalogName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      catalogRoleName: v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
