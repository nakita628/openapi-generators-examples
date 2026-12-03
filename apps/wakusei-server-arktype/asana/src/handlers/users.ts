import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AsanaNamedResourceSchema,
  MarkNotificationsRequestSchema,
  MarkNotificationsResponseSchema,
  NextPageSchema,
  NotificationResponseSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  UserUpdateRequestSchema,
  WorkspaceMembershipCompactSchema,
} from '../components'

export const getUsersUserGidNotifications = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/notifications',
    tags: ['Notifications'],
    summary: 'Get notifications for a user',
    description:
      '<b>Required scope: </b><code>notifications:read</code>\n\nReturns a paginated collection of active, unarchived notifications for the current user in newest-first Inbox order. A user may only list their own notifications. The default page size is 50 notifications.',
    successDescription: 'Successfully retrieved the requested notifications.',
  })
  .input(
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      workspace: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_at' | 'created_by' | 'created_by.name' | 'is_read' | 'offset' | 'path' | 'priority_classification' | 'story' | 'story_resource_subtype' | 'uri' | 'work_objects' | 'work_objects.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': type(NotificationResponseSchema).array(), 'next_page?': NextPageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserGidNotificationsMarkRead = os
  .route({
    method: 'POST',
    path: '/users/{user_gid}/notifications/markRead',
    tags: ['Notifications'],
    summary: 'Mark notifications as read',
    description:
      "<b>Required scope: </b><code>notifications:write</code>\n\nMarks only the given notifications as read for the authenticated user. A user may only mark their own notifications. GIDs that don't exist, don't belong to the caller, or have been deleted are reported in failed_gids rather than failing the whole request.",
    successDescription:
      'Successfully processed the request. Check failed_gids for any notifications that could not be updated.',
  })
  .input(
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'failed_gids'[]"),
      ),
      data: MarkNotificationsRequestSchema,
    }),
  )
  .output(type({ 'data?': MarkNotificationsResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserGidNotificationsMarkUnread = os
  .route({
    method: 'POST',
    path: '/users/{user_gid}/notifications/markUnread',
    tags: ['Notifications'],
    summary: 'Mark notifications as unread',
    description:
      "<b>Required scope: </b><code>notifications:write</code>\n\nMarks only the given notifications as unread for the authenticated user. A notification that is archived is also unarchived and moves to the top of Inbox, matching the Inbox UI's unarchive action. Notifications already in Inbox keep their existing position. A user may only mark their own notifications. GIDs that don't exist, don't belong to the caller, or have been deleted are reported in failed_gids rather than failing the whole request.",
    successDescription:
      'Successfully processed the request. Check failed_gids for any notifications that could not be updated.',
  })
  .input(
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'failed_gids'[]"),
      ),
      data: MarkNotificationsRequestSchema,
    }),
  )
  .output(type({ 'data?': MarkNotificationsResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGidTeamMemberships = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/team_memberships',
    tags: ['Team memberships'],
    summary: 'Get memberships from a user',
    description:
      '<b>Required scope: </b><code>team_memberships:read</code>\n\nReturns the compact team membership records for the user.',
    successDescription: "Successfully retrieved the requested users's memberships.",
  })
  .input(
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      workspace: type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'is_admin' | 'is_guest' | 'is_limited_access' | 'offset' | 'path' | 'team' | 'team.name' | 'uri' | 'user' | 'user.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(
    type({ 'data?': type(TeamMembershipCompactSchema).array(), 'next_page?': NextPageSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGidTeams = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/teams',
    tags: ['Teams'],
    summary: 'Get teams for a user',
    description:
      '<b>Required scope: </b><code>teams:read</code>\n\nReturns the compact records for all teams to which the given user is assigned.',
    successDescription:
      'Returns the team records for all teams in the organization or workspace to which the given user is assigned.',
  })
  .input(
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      organization: type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.asana_created_field',
              'custom_field_settings.custom_field.created_by',
              'custom_field_settings.custom_field.created_by.name',
              'custom_field_settings.custom_field.currency_code',
              'custom_field_settings.custom_field.custom_label',
              'custom_field_settings.custom_field.custom_label_position',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
              'custom_field_settings.custom_field.default_access_level',
              'custom_field_settings.custom_field.description',
              'custom_field_settings.custom_field.display_value',
              'custom_field_settings.custom_field.enabled',
              'custom_field_settings.custom_field.enum_options',
              'custom_field_settings.custom_field.enum_options.color',
              'custom_field_settings.custom_field.enum_options.enabled',
              'custom_field_settings.custom_field.enum_options.name',
              'custom_field_settings.custom_field.enum_value',
              'custom_field_settings.custom_field.enum_value.color',
              'custom_field_settings.custom_field.enum_value.enabled',
              'custom_field_settings.custom_field.enum_value.name',
              'custom_field_settings.custom_field.format',
              'custom_field_settings.custom_field.has_notifications_enabled',
              'custom_field_settings.custom_field.html_text_value',
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_global_to_workspace',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.is_value_read_only',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.people_value',
              'custom_field_settings.custom_field.people_value.name',
              'custom_field_settings.custom_field.precision',
              'custom_field_settings.custom_field.privacy_setting',
              'custom_field_settings.custom_field.reference_value',
              'custom_field_settings.custom_field.reference_value.name',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.resource_subtype',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'custom_field_settings.parent',
              'custom_field_settings.parent.name',
              'custom_field_settings.parent.resource_subtype',
              'custom_field_settings.project',
              'custom_field_settings.project.name',
              'custom_field_settings.project.resource_subtype',
              'description',
              'edit_team_name_or_description_access_level',
              'edit_team_visibility_or_trash_team_access_level',
              'endorsed',
              'guest_invite_management_access_level',
              'html_description',
              'join_request_management_access_level',
              'member_invite_management_access_level',
              'name',
              'offset',
              'organization',
              'organization.name',
              'path',
              'permalink_url',
              'team_content_management_access_level',
              'team_member_removal_access_level',
              'uri',
              'visibility',
            ),
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': type(TeamCompactSchema).array(), 'next_page?': NextPageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGidUserTaskList = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/user_task_list',
    tags: ['User task lists'],
    summary: "Get a user's task list",
    description:
      "<b>Required scope: </b><code>tasks:read</code>\n\nReturns the full record for a user's task list.",
    successDescription: "Successfully retrieved the user's task list.",
  })
  .input(
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      workspace: type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'name' | 'owner' | 'workspace'").array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': UserTaskListCompactSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Get multiple users',
    description:
      '<b>Required scope: </b><code>users:read</code>\n\nReturns the user records for all users in all workspaces and organizations accessible to the authenticated user. Accepts an optional workspace ID parameter.\nResults are sorted by user ID.',
    successDescription: 'Successfully retrieved the requested user records.',
  })
  .input(
    type({
      'workspace?': type('string'),
      'team?': type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'custom_fields',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
              'custom_fields.display_value',
              'custom_fields.enabled',
              'custom_fields.enum_options',
              'custom_fields.enum_options.color',
              'custom_fields.enum_options.enabled',
              'custom_fields.enum_options.name',
              'custom_fields.enum_value',
              'custom_fields.enum_value.color',
              'custom_fields.enum_value.enabled',
              'custom_fields.enum_value.name',
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_lookup_field',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.representation_type',
              'custom_fields.text_value',
              'custom_fields.type',
              'email',
              'name',
              'offset',
              'path',
              'photo',
              'photo.image_1024x1024',
              'photo.image_128x128',
              'photo.image_21x21',
              'photo.image_27x27',
              'photo.image_36x36',
              'photo.image_60x60',
              'uri',
              'workspaces',
              'workspaces.name',
            ),
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': type(UserCompactSchema).array(), 'next_page?': NextPageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGid = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}',
    tags: ['Users'],
    summary: 'Get a user',
    description:
      '<b>Required scope: </b><code>users:read</code>\n\nReturns the full user record for the single user with the provided ID.',
    successDescription: 'Returns the user specified.',
  })
  .input(
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'workspace?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'custom_fields',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
              'custom_fields.display_value',
              'custom_fields.enabled',
              'custom_fields.enum_options',
              'custom_fields.enum_options.color',
              'custom_fields.enum_options.enabled',
              'custom_fields.enum_options.name',
              'custom_fields.enum_value',
              'custom_fields.enum_value.color',
              'custom_fields.enum_value.enabled',
              'custom_fields.enum_value.name',
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_lookup_field',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.representation_type',
              'custom_fields.text_value',
              'custom_fields.type',
              'email',
              'name',
              'photo',
              'photo.image_1024x1024',
              'photo.image_128x128',
              'photo.image_21x21',
              'photo.image_27x27',
              'photo.image_36x36',
              'photo.image_60x60',
              'workspaces',
              'workspaces.name',
            ),
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': UserResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserGid = os
  .route({
    method: 'PUT',
    path: '/users/{user_gid}',
    tags: ['Users'],
    summary: 'Update a user',
    description:
      'A specific, existing user can be updated by making a PUT request on the\nURL for that user. Only the fields provided in the `data` block will be\nupdated; any unspecified fields will remain unchanged.\n\nReturns the complete updated user record.',
    successDescription: 'Successfully updated the specified user.',
  })
  .input(
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'workspace?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'custom_fields',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
              'custom_fields.display_value',
              'custom_fields.enabled',
              'custom_fields.enum_options',
              'custom_fields.enum_options.color',
              'custom_fields.enum_options.enabled',
              'custom_fields.enum_options.name',
              'custom_fields.enum_value',
              'custom_fields.enum_value.color',
              'custom_fields.enum_value.enabled',
              'custom_fields.enum_value.name',
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_lookup_field',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.representation_type',
              'custom_fields.text_value',
              'custom_fields.type',
              'email',
              'name',
              'photo',
              'photo.image_1024x1024',
              'photo.image_128x128',
              'photo.image_21x21',
              'photo.image_27x27',
              'photo.image_36x36',
              'photo.image_60x60',
              'workspaces',
              'workspaces.name',
            ),
          ).array(),
        ),
      ),
      'data?': UserUpdateRequestSchema,
    }),
  )
  .output(type({ 'data?': UserResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGidFavorites = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/favorites',
    tags: ['Users'],
    summary: "Get a user's favorites",
    description:
      "<b>Required scope: </b><code>users:read</code>\n\nReturns all of a user's favorites within a specified workspace and of a given type. The results are ordered exactly as they appear in the user's Asana sidebar in the web application. Note that this endpoint currently only returns favorites for the current user (i.e., the user associated with the authentication token).",
    successDescription: "Returns the specified user's favorites.",
  })
  .input(
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      resource_type: type("'portfolio' | 'project' | 'tag' | 'task' | 'user' | 'project_template'"),
      workspace: type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'name' | 'offset' | 'path' | 'uri'").array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': type(AsanaNamedResourceSchema).array(), 'next_page?': NextPageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserGidWorkspaceMemberships = os
  .route({
    method: 'GET',
    path: '/users/{user_gid}/workspace_memberships',
    tags: ['Workspace memberships'],
    summary: 'Get workspace memberships for a user',
    description: 'Returns the compact workspace membership records for the user.',
    successDescription: "Successfully retrieved the requested user's workspace memberships.",
  })
  .input(
    type({
      user_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'created_at',
              'is_active',
              'is_admin',
              'is_guest',
              'is_view_only',
              'offset',
              'path',
              'uri',
              'user',
              'user.name',
              'user_task_list',
              'user_task_list.name',
              'user_task_list.owner',
              'user_task_list.workspace',
              'vacation_dates',
              'vacation_dates.end_on',
              'vacation_dates.start_on',
              'workspace',
              'workspace.name',
            ),
          ).array(),
        ),
      ),
    }),
  )
  .output(
    type({ 'data?': type(WorkspaceMembershipCompactSchema).array(), 'next_page?': NextPageSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
