import { os } from '@orpc/server'
import * as z from 'zod'

export const postGroupGroupIdAudit = os
  .route({
    method: 'POST',
    path: '/group/{groupId}/audit',
    tags: ['Audit logs'],
    summary: 'Get group level audit logs',
  })
  .input(
    z.object({
      groupId: z.string(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/members',
    tags: ['Groups'],
    summary: 'List all members in a group',
  })
  .input(z.object({ groupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupGroupIdOrgOrgIdMembers = os
  .route({
    method: 'POST',
    path: '/group/{groupId}/org/{orgId}/members',
    tags: ['Groups'],
    summary: 'Add a member to an organization within a group',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdOrgs = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/orgs',
    tags: ['Groups'],
    summary: 'List all organizations in a group',
  })
  .input(
    z.object({
      groupId: z.string(),
      perPage: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdRoles = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/roles',
    tags: ['Groups'],
    summary: 'List all roles in a group',
  })
  .input(z.object({ groupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdSettings = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/settings',
    tags: ['Groups'],
    summary: 'View group settings',
  })
  .input(z.object({ groupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupGroupIdSettings = os
  .route({
    method: 'PUT',
    path: '/group/{groupId}/settings',
    tags: ['Groups'],
    summary: 'Update group settings',
  })
  .input(z.object({ groupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdTags = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/tags',
    tags: ['Groups'],
    summary: 'List all tags in a group',
  })
  .input(
    z.object({
      groupId: z.string(),
      perPage: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupGroupIdTagsDelete = os
  .route({
    method: 'POST',
    path: '/group/{groupId}/tags/delete',
    tags: ['Groups'],
    summary: 'Delete tag from group',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
