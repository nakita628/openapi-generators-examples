import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGroupGroupIdAudit = os
  .route({
    method: 'POST',
    path: '/group/{groupId}/audit',
    tags: ['Audit logs'],
    summary: 'Get group level audit logs',
  })
  .input(
    type({
      groupId: type('string'),
      'from?': type('string'),
      'to?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sortOrder?': type('string'),
      'filters?': type({
        'email?': type('string').describe(
          "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
        ),
        'event?': type
          .enumerated(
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
          )
          .describe(
            'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
          ),
        'excludeEvent?': type
          .enumerated(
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
          )
          .describe(
            'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
          ),
        'projectId?': type('string').describe('Will return only logs for this specific project.'),
        'userId?': type('string').describe(
          "User public ID. Will fetch only audit logs originated from this user's actions.",
        ),
      }),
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
  .input(type({ groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupGroupIdOrgOrgIdMembers = os
  .route({
    method: 'POST',
    path: '/group/{groupId}/org/{orgId}/members',
    tags: ['Groups'],
    summary: 'Add a member to an organization within a group',
  })
  .input(
    type({
      groupId: type('string'),
      orgId: type('string'),
      'role?': type('string').describe('The role of the user, "admin" or "collaborator".'),
      'userId?': type('string').describe('The id of the user.'),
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
    type({
      groupId: type('string'),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'name?': type('string'),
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
  .input(type({ groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdSettings = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/settings',
    tags: ['Groups'],
    summary: 'View group settings',
  })
  .input(type({ groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupGroupIdSettings = os
  .route({
    method: 'PUT',
    path: '/group/{groupId}/settings',
    tags: ['Groups'],
    summary: 'Update group settings',
  })
  .input(type({ groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdTags = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/tags',
    tags: ['Groups'],
    summary: 'List all tags in a group',
  })
  .input(
    type({
      groupId: type('string'),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      groupId: type('string'),
      'force?': type('boolean').describe(
        'force delete tag that has entities (default is `false`).',
      ),
      'key?': type('string').describe('Valid tag key.'),
      'value?': type('string').describe('Valid tag value.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
