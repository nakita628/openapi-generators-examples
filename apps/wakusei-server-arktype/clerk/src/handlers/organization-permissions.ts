import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'query?': type('string'),
      'order_by?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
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
    type({
      name: type('string').describe('The name of the permission.'),
      key: type('string').describe(
        'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
      ),
      'description?': type('string').describe('A description of the permission.'),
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
  .input(type({ permission_id: type('string') }))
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
  .input(type({ permission_id: type('string') }))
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
    type({
      permission_id: type('string'),
      'name?': type('string').describe('The name of the permission.'),
      'key?': type('string').describe(
        'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
      ),
      'description?': type('string').describe('A description of the permission.'),
    }),
  )
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
