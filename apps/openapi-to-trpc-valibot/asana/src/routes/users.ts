import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUserGidNotifications: t.procedure
    .input(
      v.object({
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        workspace: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'created_at',
              'created_by',
              'created_by.name',
              'is_read',
              'offset',
              'path',
              'priority_classification',
              'story',
              'story_resource_subtype',
              'uri',
              'work_objects',
              'work_objects.name',
            ]),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NotificationResponseSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserGidNotificationsMarkRead: t.procedure
    .input(
      v.object({
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.literal('failed_gids'))),
        data: MarkNotificationsRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: MarkNotificationsResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserGidNotificationsMarkUnread: t.procedure
    .input(
      v.object({
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.literal('failed_gids'))),
        data: MarkNotificationsRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: MarkNotificationsResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidTeamMemberships: t.procedure
    .input(
      v.object({
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        workspace: v.string(),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'is_admin',
              'is_guest',
              'is_limited_access',
              'offset',
              'path',
              'team',
              'team.name',
              'uri',
              'user',
              'user.name',
            ]),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(TeamMembershipCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidTeams: t.procedure
    .input(
      v.object({
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        organization: v.string(),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TeamCompactSchema), next_page: NextPageSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidUserTaskList: t.procedure
    .input(
      v.object({
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        workspace: v.string(),
        opt_fields: v.optional(v.array(v.picklist(['name', 'owner', 'workspace']))),
      }),
    )
    .output(v.partial(v.object({ data: UserTaskListCompactSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure
    .input(
      v.partial(
        v.object({
          workspace: v.string(),
          team: v.string(),
          opt_pretty: v.boolean(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.string(),
          opt_fields: v.array(
            v.picklist([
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
            ]),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(UserCompactSchema), next_page: NextPageSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGid: t.procedure
    .input(
      v.object({
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        workspace: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: UserResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserGid: t.procedure
    .input(
      v.object({
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        workspace: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
            ]),
          ),
        ),
        data: v.optional(UserUpdateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: UserResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidFavorites: t.procedure
    .input(
      v.object({
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        resource_type: v.optional(
          v.picklist(['portfolio', 'project', 'tag', 'task', 'user', 'project_template']),
          'project',
        ),
        workspace: v.string(),
        opt_fields: v.optional(v.array(v.picklist(['name', 'offset', 'path', 'uri']))),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(AsanaNamedResourceSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidWorkspaceMemberships: t.procedure
    .input(
      v.object({
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
            ]),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(WorkspaceMembershipCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
