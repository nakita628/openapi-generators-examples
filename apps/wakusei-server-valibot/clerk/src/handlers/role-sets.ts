import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.strictObject({
      name: v.pipe(v.string(), v.description('The name of the new role set')),
      key: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional description for the role set')),
      ),
      default_role_key: v.pipe(
        v.string(),
        v.description(
          'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
        ),
      ),
      creator_role_key: v.pipe(
        v.string(),
        v.description(
          'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['initial', 'custom']),
          v.description(
            'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
          ),
        ),
      ),
      roles: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
        ),
      ),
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
  .input(v.object({ role_set_key_or_id: v.string() }))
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
    v.object({
      role_set_key_or_id: v.string(),
      name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The new name for the role set')),
      ),
      key: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional description for the role set')),
      ),
      type: v.optional(
        v.pipe(
          v.nullable(v.literal('initial')),
          v.description(
            'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
          ),
        ),
      ),
      default_role_key: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
          ),
        ),
      ),
      creator_role_key: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
          ),
        ),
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
    v.object({
      role_set_key_or_id: v.string(),
      dest_role_set_key: v.pipe(v.string(), v.description('The key of the destination role set')),
      reassignment_mappings: v.optional(
        v.pipe(
          ReassignmentMappingsSchema,
          v.description(
            'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
          ),
        ),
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
    v.object({
      role_set_key_or_id: v.string(),
      role_keys: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
        ),
      ),
      default_role_key: v.optional(
        v.pipe(
          v.string(),
          v.description('Optionally update the default role to one of the newly added roles.'),
        ),
      ),
      creator_role_key: v.optional(
        v.pipe(
          v.string(),
          v.description('Optionally update the creator role to one of the newly added roles.'),
        ),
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
    v.object({
      role_set_key_or_id: v.string(),
      role_key: v.pipe(
        v.string(),
        v.description('The key of the role to remove from the role set'),
      ),
      to_role_key: v.pipe(v.string(), v.description('The key of the role to reassign members to')),
    }),
  )
  .output(RoleSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
