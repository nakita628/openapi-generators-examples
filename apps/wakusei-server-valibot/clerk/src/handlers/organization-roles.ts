import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      query: v.optional(v.string()),
      order_by: v.optional(v.optional(v.string(), '-created_at')),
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
    v.strictObject({
      name: v.pipe(v.string(), v.description('The name of the new organization role')),
      key: v.pipe(
        v.string(),
        v.description(
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        ),
      ),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional description for the role')),
      ),
      permissions: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Array of permission IDs to assign to the role'),
        ),
      ),
      include_in_initial_role_set: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether this role should be included in the initial role set'),
        ),
      ),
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
  .input(v.object({ organization_role_id: v.string() }))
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
  .input(v.object({ organization_role_id: v.string() }))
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
    v.object({
      organization_role_id: v.string(),
      name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The new name for the organization role')),
      ),
      key: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional description for the role')),
      ),
      permissions: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
          ),
        ),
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
  .input(v.object({ organization_role_id: v.string(), permission_id: v.string() }))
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
  .input(v.object({ organization_role_id: v.string(), permission_id: v.string() }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
