import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, RoleSchema, RolesSchema } from '../components'

export const getOrganizationRoles = os
  .route({
    method: 'GET',
    path: '/organization_roles',
    tags: ['Organization Roles'],
    summary: 'Get a list of organization roles',
    description:
      'This request returns the list of organization roles for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organization roles are ordered by descending creation date.\nMost recent roles will be returned first.',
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
  .output(RolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationRoles = os
  .route({
    method: 'POST',
    path: '/organization_roles',
    tags: ['Organization Roles'],
    summary: 'Create an organization role',
    description:
      "Creates a new organization role with the given name and permissions for an instance.\nThe key must be unique for the instance and start with the 'org:' prefix, followed by lowercase alphanumeric characters and underscores only.\nYou can optionally provide a description for the role and specify whether it should be included in the initial role set.\nOrganization roles support permissions that can be assigned to control access within the organization.",
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string').describe('The name of the new organization role'),
      key: type('string').describe(
        "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
      ),
      'description?': type('string | null').describe('Optional description for the role'),
      'permissions?': type('string[] | null').describe(
        'Array of permission IDs to assign to the role',
      ),
      'include_in_initial_role_set?': type('boolean | null').describe(
        'Whether this role should be included in the initial role set',
      ),
      '+': 'reject',
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationRolesOrganizationRoleId = os
  .route({
    method: 'GET',
    path: '/organization_roles/{organization_role_id}',
    tags: ['Organization Roles'],
    summary: 'Retrieve an organization role',
    description: 'Use this request to retrieve an existing organization role by its ID.',
    successDescription: 'Success',
  })
  .input(type({ organization_role_id: type('string') }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationRolesOrganizationRoleId = os
  .route({
    method: 'DELETE',
    path: '/organization_roles/{organization_role_id}',
    tags: ['Organization Roles'],
    summary: 'Delete an organization role',
    description:
      'Deletes the organization role.\nThe role cannot be deleted if it is currently used as the default creator role, domain default role, assigned to any members, or exists in any invitations.',
    successDescription: 'Deleted Object',
  })
  .input(type({ organization_role_id: type('string') }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationRolesOrganizationRoleId = os
  .route({
    method: 'PATCH',
    path: '/organization_roles/{organization_role_id}',
    tags: ['Organization Roles'],
    summary: 'Update an organization role',
    description:
      'Updates an existing organization role.\nYou can update the name, key, description, and permissions of the role.\nAll parameters are optional - you can update only the fields you want to change.\nIf the role is used as a creator role or domain default role, updating the key will cascade the update to the organization settings.',
    successDescription: 'Success',
  })
  .input(
    type({
      organization_role_id: type('string'),
      'name?': type('string | null').describe('The new name for the organization role'),
      'key?': type('string | null').describe(
        "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
      ),
      'description?': type('string | null').describe('Optional description for the role'),
      'permissions?': type('string[] | null').describe(
        'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
      ),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationRolesOrganizationRoleIdPermissionsPermissionId = os
  .route({
    method: 'POST',
    path: '/organization_roles/{organization_role_id}/permissions/{permission_id}',
    tags: ['Organization Roles'],
    summary: 'Assign a permission to an organization role',
    description: 'Assigns a permission to an organization role',
    successDescription: 'Success',
  })
  .input(type({ organization_role_id: type('string'), permission_id: type('string') }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionId = os
  .route({
    method: 'DELETE',
    path: '/organization_roles/{organization_role_id}/permissions/{permission_id}',
    tags: ['Organization Roles'],
    summary: 'Remove a permission from an organization role',
    description: 'Removes a permission from an organization role',
    successDescription: 'Success',
  })
  .input(type({ organization_role_id: type('string'), permission_id: type('string') }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
