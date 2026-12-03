import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DeletedObjectSchema, RoleSchema, RolesSchema } from '../components'

const t = initTRPC.create()

export const organizationRolesRouter = t.router({
  getOrganizationRoles: t.procedure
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
    .output(Schema.toStandardSchemaV1(RolesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the new organization role' }),
            key: Schema.String.annotate({
              description:
                "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
            }),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional description for the role',
              }),
            ),
            permissions: Schema.optionalKey(
              Schema.NullOr(Schema.Array(Schema.String)).annotate({
                description: 'Array of permission IDs to assign to the role',
              }),
            ),
            include_in_initial_role_set: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Whether this role should be included in the initial role set',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['name', 'key', 'description', 'permissions', 'include_in_initial_role_set'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationRolesOrganizationRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_role_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationRolesOrganizationRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_role_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationRolesOrganizationRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_role_id: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The new name for the organization role',
            }),
          ),
          key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional description for the role',
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationRolesOrganizationRoleIdPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_role_id: Schema.String, permission_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_role_id: Schema.String, permission_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
