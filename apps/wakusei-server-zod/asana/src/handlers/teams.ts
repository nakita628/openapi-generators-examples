import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectTemplateCompactSchema,
  TeamAddUserRequestSchema,
  TeamMembershipCompactSchema,
  TeamRemoveUserRequestSchema,
  TeamRequestSchema,
  TeamResponseSchema,
  UserCompactSchema,
} from '../components'

export const getTeamsTeamGidCustomFieldSettings = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}/custom_field_settings',
    tags: ['Custom field settings'],
    summary: "Get a team's custom fields",
    description:
      '<b>Required scope: </b><code>teams:read</code>\n\nReturns a list of all of the custom fields settings on a team, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
    successDescription: 'Successfully retrieved custom field settings objects for a team.',
  })
  .input(
    z.object({
      team_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'custom_field',
                'custom_field.asana_created_field',
                'custom_field.created_by',
                'custom_field.created_by.name',
                'custom_field.currency_code',
                'custom_field.custom_label',
                'custom_field.custom_label_position',
                'custom_field.date_value',
                'custom_field.date_value.date',
                'custom_field.date_value.date_time',
                'custom_field.default_access_level',
                'custom_field.description',
                'custom_field.display_value',
                'custom_field.enabled',
                'custom_field.enum_options',
                'custom_field.enum_options.color',
                'custom_field.enum_options.enabled',
                'custom_field.enum_options.name',
                'custom_field.enum_value',
                'custom_field.enum_value.color',
                'custom_field.enum_value.enabled',
                'custom_field.enum_value.name',
                'custom_field.format',
                'custom_field.has_notifications_enabled',
                'custom_field.html_text_value',
                'custom_field.id_prefix',
                'custom_field.input_restrictions',
                'custom_field.is_formula_field',
                'custom_field.is_global_to_workspace',
                'custom_field.is_lookup_field',
                'custom_field.is_value_read_only',
                'custom_field.multi_enum_values',
                'custom_field.multi_enum_values.color',
                'custom_field.multi_enum_values.enabled',
                'custom_field.multi_enum_values.name',
                'custom_field.name',
                'custom_field.number_value',
                'custom_field.people_value',
                'custom_field.people_value.name',
                'custom_field.precision',
                'custom_field.privacy_setting',
                'custom_field.reference_value',
                'custom_field.reference_value.name',
                'custom_field.representation_type',
                'custom_field.resource_subtype',
                'custom_field.text_value',
                'custom_field.type',
                'is_important',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'project',
                'project.name',
                'project.resource_subtype',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(CustomFieldSettingResponseSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamGidProjectTemplates = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}/project_templates',
    tags: ['Project templates'],
    summary: "Get a team's project templates",
    description:
      '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the compact project template records for all project templates in the team.',
    successDescription: "Successfully retrieved the requested team's project templates.",
  })
  .input(
    z.object({
      team_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'color',
                'description',
                'html_description',
                'name',
                'offset',
                'owner',
                'path',
                'public',
                'requested_dates',
                'requested_dates.description',
                'requested_dates.name',
                'requested_roles',
                'requested_roles.name',
                'team',
                'team.name',
                'uri',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(ProjectTemplateCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamGidProjects = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}/projects',
    tags: ['Projects'],
    summary: "Get a team's projects",
    description:
      '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact project records for all projects in the team.',
    successDescription: "Successfully retrieved the requested team's projects.",
  })
  .input(
    z.object({
      team_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      archived: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(ProjectCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamGidProjects = os
  .route({
    method: 'POST',
    path: '/teams/{team_gid}/projects',
    tags: ['Projects'],
    summary: 'Create a project in a team',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nCreates a project shared with the given team.\n\nReturns the full record of the newly created project.',
    successStatus: 201,
    successDescription: 'Successfully created the specified project.',
  })
  .input(
    z.object({
      team_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
      data: ProjectRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamGidTeamMemberships = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}/team_memberships',
    tags: ['Team memberships'],
    summary: 'Get memberships from a team',
    description:
      '<b>Required scope: </b><code>team_memberships:read</code>\n\nReturns the compact team memberships for the team.',
    successDescription: "Successfully retrieved the requested team's memberships.",
  })
  .input(
    z.object({
      team_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(TeamMembershipCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeams = os
  .route({
    method: 'POST',
    path: '/teams',
    tags: ['Teams'],
    summary: 'Create a team',
    description: 'Creates a team within the current workspace.',
    successStatus: 201,
    successDescription: 'Successfully created a new team.',
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
                'organization',
                'organization.name',
                'permalink_url',
                'team_content_management_access_level',
                'team_member_removal_access_level',
                'visibility',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: TeamRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TeamResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamGid = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}',
    tags: ['Teams'],
    summary: 'Get a team',
    description:
      '<b>Required scope: </b><code>teams:read</code>\n\nReturns the full record for a single team.',
    successDescription: 'Successfully retrieved the record for a single team.',
  })
  .input(
    z.object({
      team_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
                'organization',
                'organization.name',
                'permalink_url',
                'team_content_management_access_level',
                'team_member_removal_access_level',
                'visibility',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TeamResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamGid = os
  .route({
    method: 'PUT',
    path: '/teams/{team_gid}',
    tags: ['Teams'],
    summary: 'Update a team',
    description: 'Updates a team within the current workspace.',
    successDescription: 'Successfully updated the team.',
  })
  .input(
    z.object({
      team_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
                'organization',
                'organization.name',
                'permalink_url',
                'team_content_management_access_level',
                'team_member_removal_access_level',
                'visibility',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: TeamRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TeamResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamGidAddUser = os
  .route({
    method: 'POST',
    path: '/teams/{team_gid}/addUser',
    tags: ['Teams'],
    summary: 'Add a user to a team',
    description:
      'The user making this call must be a member of the team in order to add others. The user being added must exist in the same organization as the team.\n\nReturns the complete team membership record for the newly added user.',
    successDescription: 'Successfully added user to the team.',
  })
  .input(
    z.object({
      team_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'is_admin',
                'is_guest',
                'is_limited_access',
                'team',
                'team.name',
                'user',
                'user.name',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: TeamAddUserRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TeamMembershipCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamGidRemoveUser = os
  .route({
    method: 'POST',
    path: '/teams/{team_gid}/removeUser',
    tags: ['Teams'],
    summary: 'Remove a user from a team',
    description:
      'The user making this call must be a member of the team in order to remove themselves or others.',
    successDescription: 'Returns an empty data record',
  })
  .input(
    z.object({
      team_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: TeamRemoveUserRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamGidUsers = os
  .route({
    method: 'GET',
    path: '/teams/{team_gid}/users',
    tags: ['Users'],
    summary: 'Get users in a team',
    description:
      '<b>Required scope: </b><code>users:read</code>\n\nReturns the compact records for all users that are members of the team.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
    successDescription:
      'Returns the user records for all the members of the team, including guests and limited access users.',
  })
  .input(
    z.object({
      team_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      offset: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(UserCompactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
