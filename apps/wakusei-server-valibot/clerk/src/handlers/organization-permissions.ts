import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      query: v.optional(v.string()),
      order_by: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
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
    v.object({
      name: v.pipe(v.string(), v.description('The name of the permission.')),
      key: v.pipe(
        v.string(),
        v.description(
          'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A description of the permission.')),
      ),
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
  .input(v.object({ permission_id: v.string() }))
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
  .input(v.object({ permission_id: v.string() }))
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
    v.object({
      permission_id: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('The name of the permission.'))),
      key: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A description of the permission.')),
      ),
    }),
  )
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
