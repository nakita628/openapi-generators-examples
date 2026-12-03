import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGroupGroupIdAudit = os
  .route({
    method: 'POST',
    path: '/group/{groupId}/audit',
    tags: ['Audit logs'],
    summary: 'Get group level audit logs',
  })
  .input(
    v.object({
      groupId: v.string(),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/members',
    tags: ['Groups'],
    summary: 'List all members in a group',
  })
  .input(v.object({ groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupGroupIdOrgOrgIdMembers = os
  .route({
    method: 'POST',
    path: '/group/{groupId}/org/{orgId}/members',
    tags: ['Groups'],
    summary: 'Add a member to an organization within a group',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdOrgs = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/orgs',
    tags: ['Groups'],
    summary: 'List all organizations in a group',
  })
  .input(
    v.object({
      groupId: v.string(),
      perPage: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      name: v.optional(v.string()),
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
  .input(v.object({ groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdSettings = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/settings',
    tags: ['Groups'],
    summary: 'View group settings',
  })
  .input(v.object({ groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupGroupIdSettings = os
  .route({
    method: 'PUT',
    path: '/group/{groupId}/settings',
    tags: ['Groups'],
    summary: 'Update group settings',
  })
  .input(v.object({ groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupGroupIdTags = os
  .route({
    method: 'GET',
    path: '/group/{groupId}/tags',
    tags: ['Groups'],
    summary: 'List all tags in a group',
  })
  .input(
    v.object({
      groupId: v.string(),
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
