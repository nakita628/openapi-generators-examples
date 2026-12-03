import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AgentCompactSchema,
  AiStudioRunResponseSchema,
  AiStudioSeatResponseSchema,
  AsanaNamedResourceSchema,
  AuditLogEventSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EventResponseSchema,
  NextPageSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  RecordItemCompactSchema,
  TableCompactSchema,
  TagCompactSchema,
  TagCreateTagForWorkspaceRequestSchema,
  TagResponseSchema,
  TaskCompactSchema,
  TaskResponseSchema,
  TeamCompactSchema,
  UserBaseResponseSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserUpdateRequestSchema,
  WorkspaceAddUserRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
  WorkspaceRemoveUserRequestSchema,
  WorkspaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesWorkspaceGidAgents: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'behavior_guidance',
              'description',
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
              'resource_subtype',
              'uri',
              'workspace',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(AgentCompactSchema), next_page: NextPageSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidAiStudioRuns: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        start_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        division_gid: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(AiStudioRunResponseSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidAiStudioSeats: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        state: v.optional(v.picklist(['active', 'revoked'])),
        division_gid: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(AiStudioSeatResponseSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidAuditLogEvents: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        start_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        event_type: v.optional(v.string()),
        actor_type: v.optional(
          v.picklist(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator']),
        ),
        actor_gid: v.optional(v.string()),
        resource_gid: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(AuditLogEventSchema), next_page: NextPageSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidCustomFields: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'asana_created_field',
              'created_by',
              'created_by.name',
              'currency_code',
              'custom_label',
              'custom_label_position',
              'date_value',
              'date_value.date',
              'date_value.date_time',
              'default_access_level',
              'description',
              'display_value',
              'enabled',
              'enum_options',
              'enum_options.color',
              'enum_options.enabled',
              'enum_options.name',
              'enum_value',
              'enum_value.color',
              'enum_value.enabled',
              'enum_value.name',
              'format',
              'has_notifications_enabled',
              'html_text_value',
              'id_prefix',
              'input_restrictions',
              'is_formula_field',
              'is_global_to_workspace',
              'is_lookup_field',
              'is_value_read_only',
              'multi_enum_values',
              'multi_enum_values.color',
              'multi_enum_values.enabled',
              'multi_enum_values.name',
              'name',
              'number_value',
              'offset',
              'path',
              'people_value',
              'people_value.name',
              'precision',
              'privacy_setting',
              'reference_value',
              'reference_value.name',
              'representation_type',
              'resource_subtype',
              'text_value',
              'type',
              'uri',
            ]),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(CustomFieldResponseSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidProjects: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        archived: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'archived',
              'color',
              'completed',
              'completed_at',
              'completed_by',
              'completed_by.name',
              'created_at',
              'created_from_template',
              'created_from_template.name',
              'current_status',
              'current_status.author',
              'current_status.author.name',
              'current_status.color',
              'current_status.created_at',
              'current_status.created_by',
              'current_status.created_by.name',
              'current_status.html_text',
              'current_status.modified_at',
              'current_status.text',
              'current_status.title',
              'current_status_update',
              'current_status_update.resource_subtype',
              'current_status_update.title',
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
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'default_access_level',
              'default_view',
              'due_date',
              'due_on',
              'followers',
              'followers.name',
              'html_notes',
              'icon',
              'members',
              'members.name',
              'minimum_access_level_for_customization',
              'minimum_access_level_for_sharing',
              'modified_at',
              'name',
              'notes',
              'offset',
              'owner',
              'path',
              'permalink_url',
              'privacy_setting',
              'project_brief',
              'public',
              'resource_subtype',
              'start_on',
              'team',
              'team.name',
              'uri',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ProjectCompactSchema), next_page: NextPageSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceGidProjects: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'archived',
              'color',
              'completed',
              'completed_at',
              'completed_by',
              'completed_by.name',
              'created_at',
              'created_from_template',
              'created_from_template.name',
              'current_status',
              'current_status.author',
              'current_status.author.name',
              'current_status.color',
              'current_status.created_at',
              'current_status.created_by',
              'current_status.created_by.name',
              'current_status.html_text',
              'current_status.modified_at',
              'current_status.text',
              'current_status.title',
              'current_status_update',
              'current_status_update.resource_subtype',
              'current_status_update.title',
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
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'default_access_level',
              'default_view',
              'due_date',
              'due_on',
              'followers',
              'followers.name',
              'html_notes',
              'icon',
              'members',
              'members.name',
              'minimum_access_level_for_customization',
              'minimum_access_level_for_sharing',
              'modified_at',
              'name',
              'notes',
              'owner',
              'permalink_url',
              'privacy_setting',
              'project_brief',
              'public',
              'resource_subtype',
              'start_on',
              'team',
              'team.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(ProjectRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: ProjectResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidProjectsSearch: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        text: v.optional(v.string()),
        sort_by: v.optional(
          v.picklist(['due_date', 'created_at', 'completed_at', 'modified_at', 'relevance']),
          'modified_at',
        ),
        sort_ascending: v.optional(v.boolean(), false),
        completed: v.optional(v.boolean()),
        'teams.any': v.optional(v.string()),
        'owner.any': v.optional(v.string()),
        'members.any': v.optional(v.string()),
        'members.not': v.optional(v.string()),
        'portfolios.any': v.optional(v.string()),
        completed_on: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        'completed_on.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'completed_on.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'completed_at.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'completed_at.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_on: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        'created_on.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'created_on.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        due_on: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        'due_on.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'due_on.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'due_at.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'due_at.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        start_on: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        'start_on.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'start_on.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'archived',
              'color',
              'completed',
              'completed_at',
              'completed_by',
              'completed_by.name',
              'created_at',
              'created_from_template',
              'created_from_template.name',
              'current_status',
              'current_status.author',
              'current_status.author.name',
              'current_status.color',
              'current_status.created_at',
              'current_status.created_by',
              'current_status.created_by.name',
              'current_status.html_text',
              'current_status.modified_at',
              'current_status.text',
              'current_status.title',
              'current_status_update',
              'current_status_update.resource_subtype',
              'current_status_update.title',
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
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'default_access_level',
              'default_view',
              'due_date',
              'due_on',
              'followers',
              'followers.name',
              'html_notes',
              'icon',
              'members',
              'members.name',
              'minimum_access_level_for_customization',
              'minimum_access_level_for_sharing',
              'modified_at',
              'name',
              'notes',
              'owner',
              'permalink_url',
              'privacy_setting',
              'project_brief',
              'public',
              'resource_subtype',
              'start_on',
              'team',
              'team.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ProjectCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidRecordsSearch: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        text: v.optional(v.string()),
        'teams.any': v.optional(v.string()),
        'followers.any': v.optional(v.string()),
        'followers.not': v.optional(v.string()),
        'tables.any': v.optional(v.string()),
        'tables.not': v.optional(v.string()),
        'tables.all': v.optional(v.string()),
        'created_on.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'created_on.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_on: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort_by: v.optional(v.picklist(['created_at', 'modified_at']), 'modified_at'),
        sort_ascending: v.optional(v.boolean(), false),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'comment_count',
              'created_at',
              'created_by',
              'created_by.name',
              'custom_fields',
              'custom_fields.asana_created_field',
              'custom_fields.created_by',
              'custom_fields.created_by.name',
              'custom_fields.currency_code',
              'custom_fields.custom_label',
              'custom_fields.custom_label_position',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
              'custom_fields.default_access_level',
              'custom_fields.description',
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
              'custom_fields.format',
              'custom_fields.has_notifications_enabled',
              'custom_fields.html_text_value',
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_global_to_workspace',
              'custom_fields.is_lookup_field',
              'custom_fields.is_value_read_only',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.people_value',
              'custom_fields.people_value.name',
              'custom_fields.precision',
              'custom_fields.privacy_setting',
              'custom_fields.reference_value',
              'custom_fields.reference_value.name',
              'custom_fields.representation_type',
              'custom_fields.resource_subtype',
              'custom_fields.text_value',
              'custom_fields.type',
              'default_access_level',
              'deleted_at',
              'is_in_archived_table',
              'modified_at',
              'name',
              'permalink_url',
              'table',
              'table.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RecordItemCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidTables: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'created_at',
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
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
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'default_access_level',
              'modified_at',
              'name',
              'offset',
              'path',
              'uri',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TableCompactSchema), next_page: NextPageSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidTags: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'color',
              'created_at',
              'followers',
              'followers.name',
              'name',
              'notes',
              'offset',
              'path',
              'permalink_url',
              'uri',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TagCompactSchema), next_page: NextPageSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceGidTags: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'color',
              'created_at',
              'followers',
              'followers.name',
              'name',
              'notes',
              'permalink_url',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(TagCreateTagForWorkspaceRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: TagResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidTasksCustomIdCustomId: t.procedure
    .input(v.object({ workspace_gid: v.string(), custom_id: v.string() }))
    .output(v.partial(v.object({ data: TaskResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidTasksSearch: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        text: v.optional(v.string()),
        resource_subtype: v.optional(
          v.picklist(['default_task', 'milestone', 'approval', 'custom']),
          'milestone',
        ),
        'assignee.any': v.optional(v.string()),
        'assignee.not': v.optional(v.string()),
        'portfolios.any': v.optional(v.string()),
        'projects.any': v.optional(v.string()),
        'projects.not': v.optional(v.string()),
        'projects.all': v.optional(v.string()),
        'sections.any': v.optional(v.string()),
        'sections.not': v.optional(v.string()),
        'sections.all': v.optional(v.string()),
        'tags.any': v.optional(v.string()),
        'tags.not': v.optional(v.string()),
        'tags.all': v.optional(v.string()),
        'teams.any': v.optional(v.string()),
        'followers.any': v.optional(v.string()),
        'followers.not': v.optional(v.string()),
        'created_by.any': v.optional(v.string()),
        'created_by.not': v.optional(v.string()),
        'assigned_by.any': v.optional(v.string()),
        'assigned_by.not': v.optional(v.string()),
        'liked_by.not': v.optional(v.string()),
        'commented_on_by.not': v.optional(v.string()),
        'due_on.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'due_on.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        due_on: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        'due_at.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'due_at.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'start_on.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'start_on.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start_on: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        'created_on.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'created_on.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_on: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'completed_on.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'completed_on.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_on: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        'completed_at.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'completed_at.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'modified_on.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'modified_on.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        modified_on: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        'modified_at.before': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'modified_at.after': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        is_blocking: v.optional(v.boolean()),
        is_blocked: v.optional(v.boolean()),
        has_attachment: v.optional(v.boolean()),
        completed: v.optional(v.boolean()),
        is_subtask: v.optional(v.boolean()),
        sort_by: v.optional(
          v.picklist([
            'due_date',
            'created_at',
            'completed_at',
            'likes',
            'modified_at',
            'relevance',
          ]),
          'modified_at',
        ),
        sort_ascending: v.optional(v.boolean(), false),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'actual_time_minutes',
              'approval_status',
              'assigned_by',
              'assigned_by.name',
              'assignee',
              'assignee.name',
              'assignee_section',
              'assignee_section.name',
              'assignee_status',
              'completed',
              'completed_at',
              'completed_by',
              'completed_by.name',
              'created_at',
              'created_by',
              'custom_fields',
              'custom_fields.asana_created_field',
              'custom_fields.created_by',
              'custom_fields.created_by.name',
              'custom_fields.currency_code',
              'custom_fields.custom_label',
              'custom_fields.custom_label_position',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
              'custom_fields.default_access_level',
              'custom_fields.description',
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
              'custom_fields.format',
              'custom_fields.has_notifications_enabled',
              'custom_fields.html_text_value',
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_global_to_workspace',
              'custom_fields.is_lookup_field',
              'custom_fields.is_value_read_only',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.people_value',
              'custom_fields.people_value.name',
              'custom_fields.precision',
              'custom_fields.privacy_setting',
              'custom_fields.reference_value',
              'custom_fields.reference_value.name',
              'custom_fields.representation_type',
              'custom_fields.resource_subtype',
              'custom_fields.text_value',
              'custom_fields.type',
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'custom_type_status_option',
              'custom_type_status_option.name',
              'dependencies',
              'dependents',
              'due_at',
              'due_on',
              'effective_memberships',
              'external',
              'external.data',
              'followers',
              'followers.name',
              'has_subtasks_date_mismatch',
              'hearted',
              'hearts',
              'hearts.user',
              'hearts.user.name',
              'html_notes',
              'is_rendered_as_separator',
              'liked',
              'likes',
              'likes.user',
              'likes.user.name',
              'memberships',
              'memberships.project',
              'memberships.project.name',
              'memberships.project.resource_subtype',
              'memberships.section',
              'memberships.section.name',
              'modified_at',
              'name',
              'notes',
              'num_hearts',
              'num_likes',
              'num_subtasks',
              'parent',
              'parent.created_by',
              'parent.name',
              'parent.resource_subtype',
              'permalink_url',
              'projects',
              'projects.name',
              'projects.resource_subtype',
              'resource_subtype',
              'start_at',
              'start_on',
              'tags',
              'tags.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidTeams: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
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
  getWorkspacesWorkspaceGidTypeahead: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        resource_type: v.optional(
          v.picklist([
            'actor',
            'agent',
            'custom_field',
            'goal',
            'project',
            'project_template',
            'portfolio',
            'tag',
            'task',
            'team',
            'user',
          ]),
          'user',
        ),
        type: v.optional(
          v.picklist(['custom_field', 'portfolio', 'project', 'tag', 'task', 'user']),
          'user',
        ),
        query: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer())),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.literal('name'))),
      }),
    )
    .output(
      v.pipe(
        v.partial(v.object({ data: v.array(AsanaNamedResourceSchema) })),
        v.description(
          'A generic list of objects, such as those returned by the typeahead search endpoint.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidUsers: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        offset: v.optional(v.string()),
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
    .output(v.partial(v.object({ data: v.array(UserCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidUsersUserGid: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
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
  putWorkspacesWorkspaceGidUsersUserGid: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        user_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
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
  getWorkspacesWorkspaceGidWorkspaceMemberships: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        user: v.optional(v.string()),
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
  getWorkspaces: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.string(),
          opt_fields: v.array(
            v.picklist(['email_domains', 'is_organization', 'name', 'offset', 'path', 'uri']),
          ),
        }),
      ),
    )
    .output(
      v.partial(v.object({ data: v.array(WorkspaceCompactSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGid: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.picklist(['email_domains', 'is_organization', 'name']))),
      }),
    )
    .output(v.partial(v.object({ data: WorkspaceResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceGid: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.picklist(['email_domains', 'is_organization', 'name']))),
        data: v.optional(WorkspaceCompactSchema),
      }),
    )
    .output(v.partial(v.object({ data: WorkspaceResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceGidAddUser: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'email',
              'name',
              'photo',
              'photo.image_1024x1024',
              'photo.image_128x128',
              'photo.image_21x21',
              'photo.image_27x27',
              'photo.image_36x36',
              'photo.image_60x60',
            ]),
          ),
        ),
        data: v.optional(WorkspaceAddUserRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: UserBaseResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceGidRemoveUser: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        data: v.optional(WorkspaceRemoveUserRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidEvents: t.procedure
    .input(
      v.object({
        workspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        sync: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.array(EventResponseSchema),
            sync: v.pipe(
              v.string(),
              v.description('A sync token to be used with the next call to the /events endpoint.'),
              v.metadata({ examples: ['de4774f6915eae04714ca93bb2f5ee81'] }),
            ),
            has_more: v.pipe(
              v.boolean(),
              v.description('Indicates whether there are more events to pull.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description(
          'The full record for all events that have occurred since the sync token was created.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
