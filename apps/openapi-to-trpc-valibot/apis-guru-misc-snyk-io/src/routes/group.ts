import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const groupRouter = t.router({
  postGroupGroupIdAudit: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        page: v.optional(v.number()),
        sortOrder: v.optional(v.string()),
        filters: v.optional(
          v.partial(
            v.object({
              email: v.pipe(
                v.string(),
                v.description(
                  "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                ),
              ),
              event: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                ),
              ),
              excludeEvent: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                ),
              ),
              projectId: v.pipe(
                v.string(),
                v.description('Will return only logs for this specific project.'),
              ),
              userId: v.pipe(
                v.string(),
                v.description(
                  "User public ID. Will fetch only audit logs originated from this user's actions.",
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdMembers: t.procedure
    .input(v.object({ groupId: v.string() }))
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupGroupIdOrgOrgIdMembers: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        orgId: v.string(),
        role: v.optional(
          v.pipe(v.string(), v.description('The role of the user, "admin" or "collaborator".')),
        ),
        userId: v.optional(v.pipe(v.string(), v.description('The id of the user.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdOrgs: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        perPage: v.optional(v.number(), 100),
        page: v.optional(v.number()),
        name: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdRoles: t.procedure.input(v.object({ groupId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupGroupIdSettings: t.procedure.input(v.object({ groupId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGroupGroupIdSettings: t.procedure.input(v.object({ groupId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupGroupIdTags: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        perPage: v.optional(v.number()),
        page: v.optional(v.number()),
      }),
    )
    .output(v.partial(v.object({ tags: v.array(v.any()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupGroupIdTagsDelete: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description('force delete tag that has entities (default is `false`).'),
          ),
        ),
        key: v.optional(v.pipe(v.string(), v.description('Valid tag key.'))),
        value: v.optional(v.pipe(v.string(), v.description('Valid tag value.'))),
      }),
    )
    .output(
      v.partial(
        v.object({
          force: v.pipe(
            v.boolean(),
            v.description('force delete tag that has entities (default is `false`).'),
          ),
          key: v.pipe(v.string(), v.description('Valid tag key.')),
          value: v.pipe(v.string(), v.description('Valid tag value.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
