import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const groupRouter = t.router({
  postGroupGroupIdAudit: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        page: z.number().exactOptional(),
        sortOrder: z.string().exactOptional(),
        filters: z
          .object({
            email: z
              .string()
              .meta({
                description:
                  "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
              })
              .exactOptional(),
            event: z
              .enum([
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
              ])
              .meta({
                description:
                  'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
              })
              .exactOptional(),
            excludeEvent: z
              .enum([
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
              ])
              .meta({
                description:
                  'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
              })
              .exactOptional(),
            projectId: z
              .string()
              .meta({ description: 'Will return only logs for this specific project.' })
              .exactOptional(),
            userId: z
              .string()
              .meta({
                description:
                  "User public ID. Will fetch only audit logs originated from this user's actions.",
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdMembers: t.procedure
    .input(z.object({ groupId: z.string() }))
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupGroupIdOrgOrgIdMembers: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        orgId: z.string(),
        role: z
          .string()
          .meta({ description: 'The role of the user, "admin" or "collaborator".' })
          .exactOptional(),
        userId: z.string().meta({ description: 'The id of the user.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdOrgs: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        perPage: z.number().default(100).exactOptional(),
        page: z.number().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupGroupIdRoles: t.procedure.input(z.object({ groupId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupGroupIdSettings: t.procedure.input(z.object({ groupId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGroupGroupIdSettings: t.procedure.input(z.object({ groupId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupGroupIdTags: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        perPage: z.number().exactOptional(),
        page: z.number().exactOptional(),
      }),
    )
    .output(z.object({ tags: z.array(z.any()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupGroupIdTagsDelete: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        force: z
          .boolean()
          .meta({ description: 'force delete tag that has entities (default is `false`).' })
          .exactOptional(),
        key: z.string().meta({ description: 'Valid tag key.' }).exactOptional(),
        value: z.string().meta({ description: 'Valid tag value.' }).exactOptional(),
      }),
    )
    .output(
      z.object({
        force: z
          .boolean()
          .meta({ description: 'force delete tag that has entities (default is `false`).' })
          .exactOptional(),
        key: z.string().meta({ description: 'Valid tag key.' }).exactOptional(),
        value: z.string().meta({ description: 'Valid tag value.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
