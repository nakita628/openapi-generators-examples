import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddCustomFieldSettingRequestSchema,
  AddFollowersRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  ProjectCompactSchema,
  ProjectDuplicateRequestSchema,
  ProjectMembershipCompactSchema,
  ProjectPortfolioSettingCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectSaveAsTemplateRequestSchema,
  ProjectSectionInsertRequestSchema,
  ProjectStatusCompactSchema,
  ProjectStatusRequestSchema,
  ProjectStatusResponseSchema,
  ProjectUpdateRequestSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveFollowersRequestSchema,
  RemoveMembersRequestSchema,
  SectionCompactSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  TaskCompactSchema,
  TaskCountResponseSchema,
} from '../components'

export const getProjectsProjectGidCustomFieldSettings = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/custom_field_settings',
    tags: ['Custom field settings'],
    summary: "Get a project's custom fields",
    description:
      '<b>Required scope: </b><code>projects:read</code>\n\nReturns a list of all of the custom fields settings on a project, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
    successDescription: 'Successfully retrieved custom field settings objects for a project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'offset',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'path',
                'project',
                'project.name',
                'project.resource_subtype',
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
      data: z.array(CustomFieldSettingResponseSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidProjectBriefs = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/project_briefs',
    tags: ['Project briefs'],
    summary: 'Create a project brief',
    description:
      'Creates a new project brief.\n\nReturns the full record of the newly created project brief.',
    successStatus: 201,
    successDescription: 'Successfully created a new project brief.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'html_text',
                'permalink_url',
                'project',
                'project.name',
                'project.resource_subtype',
                'text',
                'title',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: ProjectBriefRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectBriefResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidProjectMemberships = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/project_memberships',
    tags: ['Project memberships'],
    summary: 'Get memberships from a project',
    description: 'Returns the compact project membership records for the project.',
    successDescription: "Successfully retrieved the requested project's memberships.",
  })
  .input(
    z.object({
      project_gid: z.string(),
      user: z.string().exactOptional(),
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
                'access_level',
                'member',
                'member.name',
                'offset',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'path',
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
      data: z.array(ProjectMembershipCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidProjectPortfolioSettings = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/project_portfolio_settings',
    tags: ['Project portfolio settings'],
    summary: 'Get project portfolio settings for a project',
    description:
      '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns a compact representation of all of the project portfolio settings for the given project.',
    successDescription:
      "Successfully retrieved the requested project's project portfolio settings.",
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'created_at',
                'is_access_control_inherited',
                'offset',
                'path',
                'portfolio',
                'project',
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
      data: z.array(ProjectPortfolioSettingCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidProjectStatuses = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/project_statuses',
    tags: ['Project statuses'],
    summary: 'Get statuses from a project',
    description:
      '*Deprecated: new integrations should prefer the `/status_updates` route.*\n\nReturns the compact project status update records for all updates on the project.',
    successDescription: "Successfully retrieved the specified project's status updates.",
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'author',
                'author.name',
                'color',
                'created_at',
                'created_by',
                'created_by.name',
                'html_text',
                'modified_at',
                'offset',
                'path',
                'text',
                'title',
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
      data: z.array(ProjectStatusCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidProjectStatuses = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/project_statuses',
    tags: ['Project statuses'],
    summary: 'Create a project status',
    description:
      '*Deprecated: new integrations should prefer the `/status_updates` route.*\n\nCreates a new status update on the project.\n\nReturns the full record of the newly created project status update.',
    successStatus: 201,
    successDescription: 'Successfully created a new story.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'author',
                'author.name',
                'color',
                'created_at',
                'created_by',
                'created_by.name',
                'html_text',
                'modified_at',
                'text',
                'title',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: ProjectStatusRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectStatusResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    tags: ['Projects'],
    summary: 'Get multiple projects',
    description:
      '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact project records for some filtered set of projects. Use one or more of the parameters provided to filter the projects returned.\n*Note: This endpoint may timeout for large domains. Try filtering by team!*\n**The `team` filter is deprecated.** Please use `GET /memberships` with `{ member: team, resource_subtype: project_membership }` to find projects shared with a team.',
    successDescription: 'Successfully retrieved projects.',
  })
  .input(
    z.object({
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
      workspace: z.string().exactOptional(),
      team: z.string().exactOptional(),
      archived: z.stringbool().exactOptional(),
      custom_type: z.string().exactOptional(),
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

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    tags: ['Projects'],
    summary: 'Create a project',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nCreate a new project in a workspace or team.\n\nEvery project is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe `workspace` parameter regardless of whether or not it is an\norganization.\n\nIf the workspace for your project is an organization, you must also\nsupply a `team` to share the project with.\n\nReturns the full record of the newly created project.\n\n**Deprecation notice:** The `team` parameter and the `private_to_team`\nvalue for `privacy_setting` are deprecated. When either is included in\nthe request, the `Asana-Change` response header will indicate an affected\ndeprecation. Clients should switch to using `POST /memberships` with\n`{ parent: project, member: team }` to share a project with a team after\ncreation.',
    successStatus: 201,
    successDescription: 'Successfully retrieved projects.',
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

export const getProjectsProjectGid = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}',
    tags: ['Projects'],
    summary: 'Get a project',
    description:
      '<b>Required scope: </b><code>projects:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nReturns the complete project record for a single project.',
    successDescription: 'Successfully retrieved the requested project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
    }),
  )
  .output(z.object({ data: ProjectResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectGid = os
  .route({
    method: 'PUT',
    path: '/projects/{project_gid}',
    tags: ['Projects'],
    summary: 'Update a project',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing project can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated project record.\n\n**Deprecation notice:** Updating the `team` field is deprecated. When this\nfield is included in the request, the `Asana-Change` response header will\nindicate an affected deprecation. Clients should switch to using\n`POST /memberships` with `{ parent: project, member: team }` to share a\nproject with a team.',
    successDescription: 'Successfully updated the project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
      data: ProjectUpdateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectGid = os
  .route({
    method: 'DELETE',
    path: '/projects/{project_gid}',
    tags: ['Projects'],
    summary: 'Delete a project',
    description:
      '<b>Required scope: </b><code>projects:delete</code>\n\nA specific, existing project can be deleted by making a DELETE request on\nthe URL for that project.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidDuplicate = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/duplicate',
    tags: ['Projects'],
    summary: 'Duplicate a project',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously handle the duplication.',
    successStatus: 201,
    successDescription: 'Successfully created the job to handle duplication.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'dates_rollup_progress',
                'dates_rollup_progress.total_tasks',
                'dates_rollup_progress.updated_tasks',
                'new_graph_export',
                'new_graph_export.completed_at',
                'new_graph_export.created_at',
                'new_graph_export.download_url',
                'new_portfolio',
                'new_portfolio.name',
                'new_portfolio.resource_subtype',
                'new_project',
                'new_project.name',
                'new_project.resource_subtype',
                'new_project_template',
                'new_project_template.name',
                'new_resource_export',
                'new_resource_export.completed_at',
                'new_resource_export.created_at',
                'new_resource_export.download_url',
                'new_task',
                'new_task.created_by',
                'new_task.name',
                'new_task.resource_subtype',
                'resource_subtype',
                'status',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: ProjectDuplicateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: JobCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidAddCustomFieldSetting = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/addCustomFieldSetting',
    tags: ['Projects'],
    summary: 'Add a custom field to a project',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nCustom fields are associated with projects by way of custom field settings.  This method creates a setting for the project.',
    successDescription: 'Successfully added the custom field to the project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
      data: AddCustomFieldSettingRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: CustomFieldSettingResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidRemoveCustomFieldSetting = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/removeCustomFieldSetting',
    tags: ['Projects'],
    summary: 'Remove a custom field from a project',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nRemoves a custom field setting from a project.',
    successDescription: 'Successfully removed the custom field from the project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: RemoveCustomFieldSettingRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidTaskCounts = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/task_counts',
    tags: ['Projects'],
    summary: 'Get task count of a project',
    description:
      '<b>Required scope: </b><code>projects:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nGet an object that holds task count fields. **All fields are excluded by default**. You must [opt in](/docs/inputoutput-options) using `opt_fields` to get any information from this endpoint.\n\nThis endpoint has an additional [rate limit](/docs/rate-limits) and each field counts especially high against our [cost limits](/docs/rate-limits#cost-limits).\n\nMilestones are just tasks, so they are included in the `num_tasks`, `num_incomplete_tasks`, and `num_completed_tasks` counts.',
    successDescription: "Successfully retrieved the requested project's task counts.",
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'num_completed_milestones',
                'num_completed_tasks',
                'num_incomplete_milestones',
                'num_incomplete_tasks',
                'num_milestones',
                'num_tasks',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskCountResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidAddMembers = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/addMembers',
    tags: ['Projects'],
    summary: 'Add users to a project',
    description:
      'Adds the specified list of users as members of the project. Note that a user being added as a member may also be added as a *follower* as a result of this operation. This is because the user\'s default notification settings (i.e., in the "Notifications" tab of "My Profile Settings") will override this endpoint\'s default behavior of setting "Tasks added" notifications to `false`.\nReturns the updated project record.',
    successDescription: 'Successfully added members to the project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
      data: AddMembersRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidRemoveMembers = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/removeMembers',
    tags: ['Projects'],
    summary: 'Remove users from a project',
    description:
      'Removes the specified list of users from members of the project.\nReturns the updated project record.',
    successDescription: 'Successfully removed the members from the project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
      data: RemoveMembersRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidAddFollowers = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/addFollowers',
    tags: ['Projects'],
    summary: 'Add followers to a project',
    description:
      'Adds the specified list of users as followers to the project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project. Therefore, if the users are not already members of the project, they will also become members as a result of this operation.\nReturns the updated project record.',
    successDescription: 'Successfully added followers to the project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
      data: AddFollowersRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidRemoveFollowers = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/removeFollowers',
    tags: ['Projects'],
    summary: 'Remove followers from a project',
    description:
      'Removes the specified list of users from following the project, this will not affect project membership status.\nReturns the updated project record.',
    successDescription: 'Successfully removed followers from the project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
      data: RemoveFollowersRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidSaveAsTemplate = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/saveAsTemplate',
    tags: ['Projects'],
    summary: 'Create a project template from a project',
    description:
      'Creates and returns a job that will asynchronously handle the project template creation.',
    successStatus: 201,
    successDescription: 'Successfully created the job to handle project template creation.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'dates_rollup_progress',
                'dates_rollup_progress.total_tasks',
                'dates_rollup_progress.updated_tasks',
                'new_graph_export',
                'new_graph_export.completed_at',
                'new_graph_export.created_at',
                'new_graph_export.download_url',
                'new_portfolio',
                'new_portfolio.name',
                'new_portfolio.resource_subtype',
                'new_project',
                'new_project.name',
                'new_project.resource_subtype',
                'new_project_template',
                'new_project_template.name',
                'new_resource_export',
                'new_resource_export.completed_at',
                'new_resource_export.created_at',
                'new_resource_export.download_url',
                'new_task',
                'new_task.created_by',
                'new_task.name',
                'new_task.resource_subtype',
                'resource_subtype',
                'status',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: ProjectSaveAsTemplateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: JobCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidRollup = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/rollup',
    tags: ['Projects'],
    summary: 'Roll up subtask dates for a project',
    description:
      "<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously roll up subtask dates for tasks in the project with the given `project_gid` whose descendant dates fall outside their current date range. Each parent task's start and due dates are reconciled to cover its descendants' date range.",
    successStatus: 201,
    successDescription: "Successfully created a job to roll up the project's subtask dates.",
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'dates_rollup_progress',
                'dates_rollup_progress.total_tasks',
                'dates_rollup_progress.updated_tasks',
                'new_graph_export',
                'new_graph_export.completed_at',
                'new_graph_export.created_at',
                'new_graph_export.download_url',
                'new_portfolio',
                'new_portfolio.name',
                'new_portfolio.resource_subtype',
                'new_project',
                'new_project.name',
                'new_project.resource_subtype',
                'new_project_template',
                'new_project_template.name',
                'new_resource_export',
                'new_resource_export.completed_at',
                'new_resource_export.created_at',
                'new_resource_export.download_url',
                'new_task',
                'new_task.created_by',
                'new_task.name',
                'new_task.resource_subtype',
                'resource_subtype',
                'status',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: JobCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidSections = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/sections',
    tags: ['Sections'],
    summary: 'Get sections in a project',
    description:
      '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact records for all sections in the specified project.',
    successDescription: 'Successfully retrieved sections in project.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'created_at',
                'name',
                'offset',
                'path',
                'project',
                'project.name',
                'project.resource_subtype',
                'projects',
                'projects.name',
                'projects.resource_subtype',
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
      data: z.array(SectionCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidSections = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/sections',
    tags: ['Sections'],
    summary: 'Create a section in a project',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nCreates a new section in a project.\nReturns the full record of the newly created section.',
    successStatus: 201,
    successDescription: 'Successfully created the specified section.',
  })
  .input(
    z.object({
      project_gid: z.string(),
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
                'created_at',
                'name',
                'project',
                'project.name',
                'project.resource_subtype',
                'projects',
                'projects.name',
                'projects.resource_subtype',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: SectionRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: SectionResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidSectionsInsert = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/sections/insert',
    tags: ['Sections'],
    summary: 'Move or Insert sections',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nMove sections relative to each other. One of\n`before_section` or `after_section` is required.\n\nSections cannot be moved between projects.\n\nReturns an empty data block.',
    successDescription: 'Successfully moved the specified section.',
  })
  .input(
    z.object({
      project_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: ProjectSectionInsertRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidTasks = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/tasks',
    tags: ['Tasks'],
    summary: 'Get tasks from a project',
    description:
      '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact task records for all tasks within the given project, ordered by their priority within the project. Tasks can exist in more than one project at a time.',
    successDescription: "Successfully retrieved the requested project's tasks.",
  })
  .input(
    z.object({
      project_gid: z.string(),
      completed_since: z.string().exactOptional(),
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
                'offset',
                'parent',
                'parent.created_by',
                'parent.name',
                'parent.resource_subtype',
                'path',
                'permalink_url',
                'projects',
                'projects.name',
                'projects.resource_subtype',
                'resource_subtype',
                'start_at',
                'start_on',
                'tags',
                'tags.name',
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
      data: z.array(TaskCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
