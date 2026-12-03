import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      query: z.string().exactOptional(),
      order_by: z.string().default('-created_at').exactOptional(),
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
    z.strictObject({
      name: z.string().meta({ description: 'The name of the new role set' }),
      key: z
        .string()
        .meta({
          description:
            "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
        })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'Optional description for the role set' })
        .exactOptional(),
      default_role_key: z
        .string()
        .meta({
          description:
            'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
        }),
      creator_role_key: z
        .string()
        .meta({
          description:
            'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
        }),
      type: z
        .enum(['initial', 'custom'])
        .meta({
          description:
            'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
        })
        .exactOptional(),
      roles: z
        .array(z.string())
        .meta({
          description:
            'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
        }),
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
  .input(z.object({ role_set_key_or_id: z.string() }))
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
    z.object({
      role_set_key_or_id: z.string(),
      name: z
        .string()
        .nullable()
        .meta({ description: 'The new name for the role set' })
        .exactOptional(),
      key: z
        .string()
        .nullable()
        .meta({
          description:
            "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
        })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'Optional description for the role set' })
        .exactOptional(),
      type: z
        .literal('initial')
        .nullable()
        .meta({
          description:
            'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
        })
        .exactOptional(),
      default_role_key: z
        .string()
        .nullable()
        .meta({
          description:
            'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
        })
        .exactOptional(),
      creator_role_key: z
        .string()
        .nullable()
        .meta({
          description:
            'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
        })
        .exactOptional(),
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
    z.object({
      role_set_key_or_id: z.string(),
      dest_role_set_key: z.string().meta({ description: 'The key of the destination role set' }),
      reassignment_mappings: ReassignmentMappingsSchema.meta({
        description:
          'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
      }).exactOptional(),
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
    z.object({
      role_set_key_or_id: z.string(),
      role_keys: z
        .array(z.string())
        .meta({
          description:
            'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
        }),
      default_role_key: z
        .string()
        .meta({
          description: 'Optionally update the default role to one of the newly added roles.',
        })
        .exactOptional(),
      creator_role_key: z
        .string()
        .meta({
          description: 'Optionally update the creator role to one of the newly added roles.',
        })
        .exactOptional(),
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
    z.object({
      role_set_key_or_id: z.string(),
      role_key: z.string().meta({ description: 'The key of the role to remove from the role set' }),
      to_role_key: z.string().meta({ description: 'The key of the role to reassign members to' }),
    }),
  )
  .output(RoleSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
