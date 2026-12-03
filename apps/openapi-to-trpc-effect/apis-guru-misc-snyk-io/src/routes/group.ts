import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const groupRouter = t.router({
  postGroupGroupIdAudit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number),
          sortOrder: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                }),
              ),
              event: Schema.optionalKey(
                Schema.Literals([
                  'api.access',
                  'group.cloud_config.settings.edit',
                  'group.create',
                  'group.delete',
                  'group.edit',
                  'group.feature_flags.edit',
                  'group.notification_settings.edit',
                  'group.org.add',
                  'group.org.remove',
                  'group.policy.create',
                  'group.policy.delete',
                  'group.policy.edit',
                  'group.request_access_settings.edit',
                  'group.role.create',
                  'group.role.edit',
                  'group.service_account.create',
                  'group.service_account.delete',
                  'group.service_account.edit',
                  'group.settings.edit',
                  'group.settings.feature_flag.edit',
                  'group.sso.auth0_connection.create',
                  'group.sso.auth0_connection.edit',
                  'group.sso.create',
                  'group.sso.edit',
                  'group.tag.create',
                  'group.tag.delete',
                  'group.user.add',
                  'group.user.provision.accept',
                  'group.user.provision.create',
                  'group.user.provision.delete',
                  'group.user.remove',
                  'group.user.role.edit',
                ]).annotate({
                  description:
                    'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                }),
              ),
              excludeEvent: Schema.optionalKey(
                Schema.Literals([
                  'api.access',
                  'group.cloud_config.settings.edit',
                  'group.create',
                  'group.delete',
                  'group.edit',
                  'group.feature_flags.edit',
                  'group.notification_settings.edit',
                  'group.org.add',
                  'group.org.remove',
                  'group.policy.create',
                  'group.policy.delete',
                  'group.policy.edit',
                  'group.request_access_settings.edit',
                  'group.role.create',
                  'group.role.edit',
                  'group.service_account.create',
                  'group.service_account.delete',
                  'group.service_account.edit',
                  'group.settings.edit',
                  'group.settings.feature_flag.edit',
                  'group.sso.auth0_connection.create',
                  'group.sso.auth0_connection.edit',
                  'group.sso.create',
                  'group.sso.edit',
                  'group.tag.create',
                  'group.tag.delete',
                  'group.user.add',
                  'group.user.provision.accept',
                  'group.user.provision.create',
                  'group.user.provision.delete',
                  'group.user.remove',
                  'group.user.role.edit',
                ]).annotate({
                  description:
                    'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                }),
              ),
              projectId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Will return only logs for this specific project.',
                }),
              ),
              userId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "User public ID. Will fetch only audit logs originated from this user's actions.",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupGroupIdOrgOrgIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          orgId: Schema.String,
          role: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The role of the user, "admin" or "collaborator".',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the user.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdOrgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          perPage: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.optionalKey(Schema.Number),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdRoles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupGroupIdSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          perPage: Schema.optionalKey(Schema.Number),
          page: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tags: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupGroupIdTagsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'force delete tag that has entities (default is `false`).',
            }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag key.' })),
          value: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag value.' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'force delete tag that has entities (default is `false`).',
            }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag key.' })),
          value: Schema.optionalKey(Schema.String.annotate({ description: 'Valid tag value.' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
