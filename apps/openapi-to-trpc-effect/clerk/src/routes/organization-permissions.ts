import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DeletedObjectSchema, PermissionSchema, PermissionsSchema } from '../components'

const t = initTRPC.create()

export const organizationPermissionsRouter = t.router({
  getOrganizationPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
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
    .output(Schema.toStandardSchemaV1(PermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the permission.' }),
          key: Schema.String.annotate({
            description:
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the permission.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationPermissionsPermissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ permission_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationPermissionsPermissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ permission_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permission_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the permission.' }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the permission.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
