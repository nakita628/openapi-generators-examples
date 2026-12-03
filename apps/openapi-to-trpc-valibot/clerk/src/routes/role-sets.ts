import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeletedObjectSchema,
  ReassignmentMappingsSchema,
  RoleSetSchema,
  RoleSetsSchema,
} from '../components'

const t = initTRPC.create()

export const roleSetsRouter = t.router({
  getRoleSets: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        order_by: v.optional(v.string(), '-created_at'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(RoleSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleSetsRoleSetKeyOrId: t.procedure
    .input(v.object({ role_set_key_or_id: v.string() }))
    .output(RoleSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleSetsRoleSetKeyOrId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSetsRoleSetKeyOrIdReplace: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSetsRoleSetKeyOrIdRoles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSetsRoleSetKeyOrIdRolesReplace: t.procedure
    .input(
      v.object({
        role_set_key_or_id: v.string(),
        role_key: v.pipe(
          v.string(),
          v.description('The key of the role to remove from the role set'),
        ),
        to_role_key: v.pipe(
          v.string(),
          v.description('The key of the role to reassign members to'),
        ),
      }),
    )
    .output(RoleSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
