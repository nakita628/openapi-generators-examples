import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      principalRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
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
    z.object({
      principalRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
      currentEntityVersion: z
        .int()
        .meta({
          description:
            'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
        }),
      properties: z
        .record(z.string(), z.string())
        .nullable()
        .meta({
          description:
            'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
        }),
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
    z.object({
      principalRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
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
    z.object({
      principalRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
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
    z.object({
      principalRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
      catalogName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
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
    z.object({
      principalRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
      catalogName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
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
    z.object({
      principalRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
      catalogName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
      catalogRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
