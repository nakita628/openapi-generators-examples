import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          workspace: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(NotificationResponseSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserGidNotificationsMarkRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.Literal('failed_gids'))),
          data: MarkNotificationsRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(MarkNotificationsResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserGidNotificationsMarkUnread: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.Literal('failed_gids'))),
          data: MarkNotificationsRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(MarkNotificationsResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidTeamMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          workspace: Schema.String,
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(TeamMembershipCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          organization: Schema.String,
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(TeamCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidUserTaskList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          workspace: Schema.String,
          opt_fields: Schema.optionalKey(
            Schema.Array(Schema.Literals(['name', 'owner', 'workspace'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(UserTaskListCompactSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(UserCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          workspace: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserResponseSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          workspace: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(UserUpdateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidFavorites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          resource_type: Schema.Literals([
            'portfolio',
            'project',
            'tag',
            'task',
            'user',
            'project_template',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('project'))),
          workspace: Schema.String,
          opt_fields: Schema.optionalKey(
            Schema.Array(Schema.Literals(['name', 'offset', 'path', 'uri'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(AsanaNamedResourceSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserGidWorkspaceMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(WorkspaceMembershipCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
