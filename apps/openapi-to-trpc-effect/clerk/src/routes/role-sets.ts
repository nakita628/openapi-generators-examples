import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-created_at'))),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the new role set' }),
            key: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional description for the role set',
              }),
            ),
            default_role_key: Schema.String.annotate({
              description:
                'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
            }),
            creator_role_key: Schema.String.annotate({
              description:
                'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
            }),
            type: Schema.optionalKey(
              Schema.Literals(['initial', 'custom']).annotate({
                description:
                  'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
              }),
            ),
            roles: Schema.Array(Schema.String).annotate({
              description:
                'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'key',
                'description',
                'default_role_key',
                'creator_role_key',
                'type',
                'roles',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleSetsRoleSetKeyOrId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RoleSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleSetsRoleSetKeyOrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_set_key_or_id: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The new name for the role set' }),
          ),
          key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional description for the role set',
            }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.Literal('initial')).annotate({
              description:
                'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
            }),
          ),
          default_role_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
            }),
          ),
          creator_role_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSetsRoleSetKeyOrIdReplace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_set_key_or_id: Schema.String,
          dest_role_set_key: Schema.String.annotate({
            description: 'The key of the destination role set',
          }),
          reassignment_mappings: Schema.optionalKey(
            ReassignmentMappingsSchema.annotate({
              description:
                'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSetsRoleSetKeyOrIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_set_key_or_id: Schema.String,
          role_keys: Schema.Array(Schema.String).annotate({
            description:
              'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
          }),
          default_role_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optionally update the default role to one of the newly added roles.',
            }),
          ),
          creator_role_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optionally update the creator role to one of the newly added roles.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleSetsRoleSetKeyOrIdRolesReplace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_set_key_or_id: Schema.String,
          role_key: Schema.String.annotate({
            description: 'The key of the role to remove from the role set',
          }),
          to_role_key: Schema.String.annotate({
            description: 'The key of the role to reassign members to',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
