import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeletedObjectSchema,
  ReassignmentMappingsSchema,
  RoleSetSchema,
  RoleSetsSchema,
} from '../components'

export const getRoleSets = os
  .route({
    method: 'GET',
    path: '/role_sets',
    tags: ['Role Sets'],
    summary: 'Get a list of role sets',
    description:
      'Returns a list of role sets for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe role sets are ordered by descending creation date by default.',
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
  .output(RoleSetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleSets = os
  .route({
    method: 'POST',
    path: '/role_sets',
    tags: ['Role Sets'],
    summary: 'Create a role set',
    description:
      "Creates a new role set with the given name and roles.\nThe key must be unique for the instance and start with the 'role_set:' prefix, followed by lowercase alphanumeric characters and underscores only.\nYou must provide at least one role and specify a default role key and creator role key.",
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string').describe('The name of the new role set'),
      'key?': type('string').describe(
        "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
      ),
      'description?': type('string | null').describe('Optional description for the role set'),
      default_role_key: type('string').describe(
        'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
      ),
      creator_role_key: type('string').describe(
        'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
      ),
      'type?': type("'initial' | 'custom'").describe(
        'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
      ),
      roles: type('string[]').describe(
        'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
      ),
      '+': 'reject',
    }),
  )
  .output(RoleSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleSetsRoleSetKeyOrId = os
  .route({
    method: 'GET',
    path: '/role_sets/{role_set_key_or_id}',
    tags: ['Role Sets'],
    summary: 'Retrieve a role set',
    description: 'Retrieves an existing role set by its key or ID.',
    successDescription: 'Success',
  })
  .input(type({ role_set_key_or_id: type('string') }))
  .output(RoleSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleSetsRoleSetKeyOrId = os
  .route({
    method: 'PATCH',
    path: '/role_sets/{role_set_key_or_id}',
    tags: ['Role Sets'],
    summary: 'Update a role set',
    description:
      'Updates an existing role set.\nYou can update the name, key, description, type, default role, or creator role.\nAll parameters are optional - you can update only the fields you want to change.',
    successDescription: 'Success',
  })
  .input(
    type({
      role_set_key_or_id: type('string'),
      'name?': type('string | null').describe('The new name for the role set'),
      'key?': type('string | null').describe(
        "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
      ),
      'description?': type('string | null').describe('Optional description for the role set'),
      'type?': type("'initial' | null").describe(
        'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
      ),
      'default_role_key?': type('string | null').describe(
        'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
      ),
      'creator_role_key?': type('string | null').describe(
        'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
      ),
    }),
  )
  .output(RoleSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleSetsRoleSetKeyOrIdReplace = os
  .route({
    method: 'POST',
    path: '/role_sets/{role_set_key_or_id}/replace',
    tags: ['Role Sets'],
    summary: 'Replace a role set',
    description:
      'Replaces a role set with another role set. This is functionally equivalent to deleting\nthe role set but allows for atomic replacement with migration support.\nOrganizations using this role set will be migrated to the destination role set.',
    successDescription: 'Deleted Object',
  })
  .input(
    type({
      role_set_key_or_id: type('string'),
      dest_role_set_key: type('string').describe('The key of the destination role set'),
      'reassignment_mappings?': ReassignmentMappingsSchema.describe(
        'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
      ),
    }),
  )
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleSetsRoleSetKeyOrIdRoles = os
  .route({
    method: 'POST',
    path: '/role_sets/{role_set_key_or_id}/roles',
    tags: ['Role Sets'],
    summary: 'Add roles to a role set',
    description:
      'Adds one or more roles to an existing role set.\nYou can optionally update the default role or creator role when adding new roles.',
    successDescription: 'Success',
  })
  .input(
    type({
      role_set_key_or_id: type('string'),
      role_keys: type('string[]').describe(
        'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
      ),
      'default_role_key?': type('string').describe(
        'Optionally update the default role to one of the newly added roles.',
      ),
      'creator_role_key?': type('string').describe(
        'Optionally update the creator role to one of the newly added roles.',
      ),
    }),
  )
  .output(RoleSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleSetsRoleSetKeyOrIdRolesReplace = os
  .route({
    method: 'POST',
    path: '/role_sets/{role_set_key_or_id}/roles/replace',
    tags: ['Role Sets'],
    summary: 'Replace a role in a role set',
    description:
      'Replaces a role in a role set with another role. This atomically removes\nthe source role and reassigns any members to the destination role.',
    successDescription: 'Success',
  })
  .input(
    type({
      role_set_key_or_id: type('string'),
      role_key: type('string').describe('The key of the role to remove from the role set'),
      to_role_key: type('string').describe('The key of the role to reassign members to'),
    }),
  )
  .output(RoleSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
