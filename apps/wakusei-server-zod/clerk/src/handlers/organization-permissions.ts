import { os } from '@orpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, PermissionSchema, PermissionsSchema } from '../components'

export const getOrganizationPermissions = os
  .route({
    method: 'GET',
    path: '/organization_permissions',
    tags: ['Organization Permissions'],
    summary: 'Get a list of all organization permissions',
    description: 'Retrieves all organization permissions for the given instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().exactOptional(),
      order_by: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(PermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationPermissions = os
  .route({
    method: 'POST',
    path: '/organization_permissions',
    tags: ['Organization Permissions'],
    summary: 'Create a new organization permission',
    description: 'Creates a new organization permission for the given instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z.string().meta({ description: 'The name of the permission.' }),
      key: z
        .string()
        .meta({
          description:
            'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
        }),
      description: z
        .string()
        .meta({ description: 'A description of the permission.' })
        .exactOptional(),
    }),
  )
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationPermissionsPermissionId = os
  .route({
    method: 'GET',
    path: '/organization_permissions/{permission_id}',
    tags: ['Organization Permissions'],
    summary: 'Get an organization permission',
    description: 'Retrieves the details of an organization permission.',
    successDescription: 'Success',
  })
  .input(z.object({ permission_id: z.string() }))
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationPermissionsPermissionId = os
  .route({
    method: 'DELETE',
    path: '/organization_permissions/{permission_id}',
    tags: ['Organization Permissions'],
    summary: 'Delete an organization permission',
    description: 'Deletes an organization permission.\nSystem permissions cannot be deleted.',
    successDescription: 'Deleted Object',
  })
  .input(z.object({ permission_id: z.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationPermissionsPermissionId = os
  .route({
    method: 'PATCH',
    path: '/organization_permissions/{permission_id}',
    tags: ['Organization Permissions'],
    summary: 'Update an organization permission',
    description:
      'Updates the properties of an existing organization permission.\nSystem permissions cannot be updated.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      permission_id: z.string(),
      name: z.string().meta({ description: 'The name of the permission.' }).exactOptional(),
      key: z
        .string()
        .meta({
          description:
            'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A description of the permission.' })
        .exactOptional(),
    }),
  )
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
