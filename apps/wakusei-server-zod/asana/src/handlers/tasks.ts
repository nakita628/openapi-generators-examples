import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateTimeTrackingEntryRequestSchema,
  DependencyTypeRequestSchema,
  EmptyResponseSchema,
  JobCompactSchema,
  ModifyDependenciesRequestSchema,
  ModifyDependentsRequestSchema,
  NextPageSchema,
  ProjectCompactSchema,
  StoryCompactSchema,
  StoryResponseSchema,
  TagCompactSchema,
  TaskAddFollowersRequestSchema,
  TaskAddProjectRequestSchema,
  TaskAddTagRequestSchema,
  TaskCompactSchema,
  TaskCreateRequestSchema,
  TaskDuplicateRequestSchema,
  TaskRemoveFollowersRequestSchema,
  TaskRemoveProjectRequestSchema,
  TaskRemoveTagRequestSchema,
  TaskResponseSchema,
  TaskSetParentRequestSchema,
  TaskStoryCreateRequestSchema,
  TaskUpdateRequestSchema,
  TimeTrackingEntryBaseSchema,
  TimeTrackingEntryCompactSchema,
} from '../components'

export const getTasksTaskGidProjects = os
  .route({
    method: 'GET',
    path: '/tasks/{task_gid}/projects',
    tags: ['Projects'],
    summary: 'Get projects a task is in',
    description:
      '<b>Required scope: </b><code>projects:read</code>\n\nReturns a compact representation of all of the projects the task is in.',
    successDescription: 'Successfully retrieved the projects for the given task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
      include_inherited_projects: z.stringbool().default(false).exactOptional(),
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

export const getTasksTaskGidStories = os
  .route({
    method: 'GET',
    path: '/tasks/{task_gid}/stories',
    tags: ['Stories'],
    summary: 'Get stories from a task',
    description:
      '<b>Required scope: </b><code>stories:read</code>\n\nReturns the compact records for all stories on the task.',
    successDescription: "Successfully retrieved the specified task's stories.",
  })
  .input(
    z.object({
      task_gid: z.string(),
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
      created_after: z.iso.datetime({ offset: true }).exactOptional(),
      resource_subtype: z.literal('comment_added').exactOptional(),
      sort_ascending: z.stringbool().default(true).exactOptional(),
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
                'anchor_gid',
                'assignee',
                'assignee.name',
                'comment_gid',
                'created_at',
                'created_by',
                'created_by.name',
                'custom_field',
                'custom_field.date_value',
                'custom_field.date_value.date',
                'custom_field.date_value.date_time',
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
                'custom_field.id_prefix',
                'custom_field.input_restrictions',
                'custom_field.is_formula_field',
                'custom_field.is_lookup_field',
                'custom_field.multi_enum_values',
                'custom_field.multi_enum_values.color',
                'custom_field.multi_enum_values.enabled',
                'custom_field.multi_enum_values.name',
                'custom_field.name',
                'custom_field.number_value',
                'custom_field.representation_type',
                'custom_field.text_value',
                'custom_field.type',
                'dependency',
                'dependency.created_by',
                'dependency.name',
                'dependency.resource_subtype',
                'duplicate_of',
                'duplicate_of.created_by',
                'duplicate_of.name',
                'duplicate_of.resource_subtype',
                'duplicated_from',
                'duplicated_from.created_by',
                'duplicated_from.name',
                'duplicated_from.resource_subtype',
                'follower',
                'follower.name',
                'hearted',
                'hearts',
                'hearts.user',
                'hearts.user.name',
                'html_text',
                'is_editable',
                'is_edited',
                'is_pinned',
                'liked',
                'likes',
                'likes.user',
                'likes.user.name',
                'new_approval_status',
                'new_date_value',
                'new_dates',
                'new_dates.due_at',
                'new_dates.due_on',
                'new_dates.start_on',
                'new_enum_value',
                'new_enum_value.color',
                'new_enum_value.enabled',
                'new_enum_value.name',
                'new_multi_enum_values',
                'new_multi_enum_values.color',
                'new_multi_enum_values.enabled',
                'new_multi_enum_values.name',
                'new_name',
                'new_number_value',
                'new_people_value',
                'new_people_value.name',
                'new_resource_subtype',
                'new_section',
                'new_section.name',
                'new_text_value',
                'num_hearts',
                'num_likes',
                'offset',
                'old_approval_status',
                'old_date_value',
                'old_dates',
                'old_dates.due_at',
                'old_dates.due_on',
                'old_dates.start_on',
                'old_enum_value',
                'old_enum_value.color',
                'old_enum_value.enabled',
                'old_enum_value.name',
                'old_multi_enum_values',
                'old_multi_enum_values.color',
                'old_multi_enum_values.enabled',
                'old_multi_enum_values.name',
                'old_name',
                'old_number_value',
                'old_people_value',
                'old_people_value.name',
                'old_resource_subtype',
                'old_section',
                'old_section.name',
                'old_text_value',
                'path',
                'previews',
                'previews.fallback',
                'previews.footer',
                'previews.header',
                'previews.header_link',
                'previews.html_text',
                'previews.text',
                'previews.title',
                'previews.title_link',
                'project',
                'project.name',
                'project.resource_subtype',
                'reaction_summary',
                'reaction_summary.count',
                'reaction_summary.emoji_base',
                'reaction_summary.reacted',
                'reaction_summary.variant',
                'resource_subtype',
                'source',
                'sticker_name',
                'story',
                'story.anchor_gid',
                'story.comment_gid',
                'story.created_at',
                'story.created_by',
                'story.created_by.name',
                'story.resource_subtype',
                'story.text',
                'tag',
                'tag.name',
                'target',
                'target.created_by',
                'target.name',
                'target.resource_subtype',
                'task',
                'task.created_by',
                'task.name',
                'task.resource_subtype',
                'text',
                'type',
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
      data: z.array(StoryCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidStories = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/stories',
    tags: ['Stories'],
    summary: 'Create a story on a task',
    description:
      "<b>Required scope: </b><code>stories:write</code>\n\nAdds a story to a task. This endpoint currently only allows for comment\nstories to be created. The comment will be authored by the currently\nauthenticated user, and timestamped when the server receives the request.\n\nOmit `parent_comment` to create a top-level comment. To create a threaded\nreply, pass the top-level comment's `comment_gid`, not its story `gid`.\nRetrieve it with `GET /stories/{story_gid}?opt_fields=comment_gid` or\n`GET /tasks/{task_gid}/stories?opt_fields=comment_gid,text,anchor_gid`.\nThe parent must belong to this task and must not itself be a reply.\nA top-level comment's `anchor_gid` is the task GID; a reply's `anchor_gid`\nis its parent comment's envelope GID.\n\nReturns the full record for the new story added to the task.",
    successStatus: 201,
    successDescription: 'Successfully created a new story.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
                'anchor_gid',
                'assignee',
                'assignee.name',
                'comment_gid',
                'created_at',
                'created_by',
                'created_by.name',
                'custom_field',
                'custom_field.date_value',
                'custom_field.date_value.date',
                'custom_field.date_value.date_time',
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
                'custom_field.id_prefix',
                'custom_field.input_restrictions',
                'custom_field.is_formula_field',
                'custom_field.is_lookup_field',
                'custom_field.multi_enum_values',
                'custom_field.multi_enum_values.color',
                'custom_field.multi_enum_values.enabled',
                'custom_field.multi_enum_values.name',
                'custom_field.name',
                'custom_field.number_value',
                'custom_field.representation_type',
                'custom_field.text_value',
                'custom_field.type',
                'dependency',
                'dependency.created_by',
                'dependency.name',
                'dependency.resource_subtype',
                'duplicate_of',
                'duplicate_of.created_by',
                'duplicate_of.name',
                'duplicate_of.resource_subtype',
                'duplicated_from',
                'duplicated_from.created_by',
                'duplicated_from.name',
                'duplicated_from.resource_subtype',
                'follower',
                'follower.name',
                'hearted',
                'hearts',
                'hearts.user',
                'hearts.user.name',
                'html_text',
                'is_editable',
                'is_edited',
                'is_pinned',
                'liked',
                'likes',
                'likes.user',
                'likes.user.name',
                'new_approval_status',
                'new_date_value',
                'new_dates',
                'new_dates.due_at',
                'new_dates.due_on',
                'new_dates.start_on',
                'new_enum_value',
                'new_enum_value.color',
                'new_enum_value.enabled',
                'new_enum_value.name',
                'new_multi_enum_values',
                'new_multi_enum_values.color',
                'new_multi_enum_values.enabled',
                'new_multi_enum_values.name',
                'new_name',
                'new_number_value',
                'new_people_value',
                'new_people_value.name',
                'new_resource_subtype',
                'new_section',
                'new_section.name',
                'new_text_value',
                'num_hearts',
                'num_likes',
                'old_approval_status',
                'old_date_value',
                'old_dates',
                'old_dates.due_at',
                'old_dates.due_on',
                'old_dates.start_on',
                'old_enum_value',
                'old_enum_value.color',
                'old_enum_value.enabled',
                'old_enum_value.name',
                'old_multi_enum_values',
                'old_multi_enum_values.color',
                'old_multi_enum_values.enabled',
                'old_multi_enum_values.name',
                'old_name',
                'old_number_value',
                'old_people_value',
                'old_people_value.name',
                'old_resource_subtype',
                'old_section',
                'old_section.name',
                'old_text_value',
                'previews',
                'previews.fallback',
                'previews.footer',
                'previews.header',
                'previews.header_link',
                'previews.html_text',
                'previews.text',
                'previews.title',
                'previews.title_link',
                'project',
                'project.name',
                'project.resource_subtype',
                'reaction_summary',
                'reaction_summary.count',
                'reaction_summary.emoji_base',
                'reaction_summary.reacted',
                'reaction_summary.variant',
                'resource_subtype',
                'source',
                'sticker_name',
                'story',
                'story.anchor_gid',
                'story.comment_gid',
                'story.created_at',
                'story.created_by',
                'story.created_by.name',
                'story.resource_subtype',
                'story.text',
                'tag',
                'tag.name',
                'target',
                'target.created_by',
                'target.name',
                'target.resource_subtype',
                'task',
                'task.created_by',
                'task.name',
                'task.resource_subtype',
                'text',
                'type',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: TaskStoryCreateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: StoryResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskGidTags = os
  .route({
    method: 'GET',
    path: '/tasks/{task_gid}/tags',
    tags: ['Tags'],
    summary: "Get a task's tags",
    description:
      '<b>Required scope: </b><code>tags:read</code>\n\nGet a compact representation of all of the tags the task has.',
    successDescription: 'Successfully retrieved the tags for the given task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(TagCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'Get multiple tasks',
    description:
      '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact task records for some filtered set of tasks. Use one or more of the parameters provided to filter the tasks returned. You must specify a `project` or `tag` if you do not specify `assignee` and `workspace`.\n\nFor more complex task retrieval, use [workspaces/{workspace_gid}/tasks/search](/reference/searchtasksforworkspace).',
    successDescription: 'Successfully retrieved requested tasks.',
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
      assignee: z.string().exactOptional(),
      project: z.string().exactOptional(),
      section: z.string().exactOptional(),
      workspace: z.string().exactOptional(),
      completed_since: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2012-02-22T02:06:58.158Z'] })
        .exactOptional(),
      modified_since: z.iso.datetime({ offset: true }).exactOptional(),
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

export const postTasks = os
  .route({
    method: 'POST',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'Create a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nCreating a new task is as easy as POSTing to the `/tasks` endpoint with a\ndata block containing the fields you’d like to set on the task. Any\nunspecified fields will take on default values.\n\nEvery task is required to be created in a specific workspace, and this\nworkspace cannot be changed once set. The workspace need not be set\nexplicitly if you specify `projects` or a `parent` task instead.',
    successStatus: 201,
    successDescription: 'Successfully created a new task.',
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
        )
        .exactOptional(),
      data: TaskCreateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TaskResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskGid = os
  .route({
    method: 'GET',
    path: '/tasks/{task_gid}',
    tags: ['Tasks'],
    summary: 'Get a task',
    description:
      '<b>Required scope: </b><code>tasks:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>effective_memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type_status_option</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>actual_time_minutes</code></td>\n    <td><code>time_tracking_entries:read</code></td>\n  </tr>\n</table>\n\nReturns the complete task record for a single task.',
    successDescription: 'Successfully retrieved the specified task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksTaskGid = os
  .route({
    method: 'PUT',
    path: '/tasks/{task_gid}',
    tags: ['Tasks'],
    summary: 'Update a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nA specific, existing task can be updated by making a PUT request on the\nURL for that task. Only the fields provided in the `data` block will be\nupdated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated task record.',
    successDescription: 'Successfully updated the specified task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
        )
        .exactOptional(),
      data: TaskUpdateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TaskResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksTaskGid = os
  .route({
    method: 'DELETE',
    path: '/tasks/{task_gid}',
    tags: ['Tasks'],
    summary: 'Delete a task',
    description:
      '<b>Required scope: </b><code>tasks:delete</code>\n\nA specific, existing task can be deleted by making a DELETE request on\nthe URL for that task. Deleted tasks go into the “trash” of the user\nmaking the delete request. Tasks can be recovered from the trash within a\nperiod of 30 days; afterward they are completely removed from the system.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidDuplicate = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/duplicate',
    tags: ['Tasks'],
    summary: 'Duplicate a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nCreates and returns a job that will asynchronously handle the duplication.',
    successStatus: 201,
    successDescription: 'Successfully created the job to handle duplication.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
      data: TaskDuplicateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: JobCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskGidSubtasks = os
  .route({
    method: 'GET',
    path: '/tasks/{task_gid}/subtasks',
    tags: ['Tasks'],
    summary: 'Get subtasks from a task',
    description:
      '<b>Required scope: </b><code>tasks:read</code>\n\nReturns a compact representation of all of the subtasks of a task.',
    successDescription: "Successfully retrieved the specified task's subtasks.",
  })
  .input(
    z.object({
      task_gid: z.string(),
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

export const postTasksTaskGidSubtasks = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/subtasks',
    tags: ['Tasks'],
    summary: 'Create a subtask',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nCreates a new subtask and adds it to the parent task. Returns the full record for the newly created subtask.',
    successStatus: 201,
    successDescription: 'Successfully created the specified subtask.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
        )
        .exactOptional(),
      data: TaskCreateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TaskResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidSetParent = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/setParent',
    tags: ['Tasks'],
    summary: 'Set the parent of a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nUpdates the parent of a given task. This endpoint can be used to make a task a subtask of another task, or to remove its existing parent.\nWhen using `insert_before` and `insert_after`, at most one of those two options can be specified, and they must already be subtasks of the parent.\nReturns the complete, updated record of the affected [task](/reference/tasks#/task).',
    successDescription: 'Successfully changed the parent of the specified subtask.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
        )
        .exactOptional(),
      data: TaskSetParentRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TaskResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskGidDependencies = os
  .route({
    method: 'GET',
    path: '/tasks/{task_gid}/dependencies',
    tags: ['Tasks'],
    summary: 'Get dependencies from a task',
    description:
      '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact representations of all of the dependencies of a task.',
    successDescription: "Successfully retrieved the specified task's dependencies.",
  })
  .input(
    z.object({
      task_gid: z.string(),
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

export const postTasksTaskGidAddDependencies = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/addDependencies',
    tags: ['Tasks'],
    summary: 'Set dependencies for a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nMarks a set of tasks as dependencies of this task, if they are not already dependencies. *A task can have at most 30 dependents and dependencies combined*.',
    successDescription: 'Successfully set the specified dependencies on the task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: z
        .intersection(ModifyDependenciesRequestSchema, DependencyTypeRequestSchema)
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidRemoveDependencies = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/removeDependencies',
    tags: ['Tasks'],
    summary: 'Unlink dependencies from a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nUnlinks a set of dependencies from this task.',
    successDescription: 'Successfully unlinked the dependencies from the specified task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: ModifyDependenciesRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskGidDependents = os
  .route({
    method: 'GET',
    path: '/tasks/{task_gid}/dependents',
    tags: ['Tasks'],
    summary: 'Get dependents from a task',
    description:
      '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact representations of all of the dependents of a task.',
    successDescription: 'Successfully retrieved the specified dependents of the task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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

export const postTasksTaskGidAddDependents = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/addDependents',
    tags: ['Tasks'],
    summary: 'Set dependents for a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nMarks a set of tasks as dependents of this task, if they are not already dependents. *A task can have at most 30 dependents and dependencies combined*.',
    successDescription: 'Successfully set the specified dependents on the given task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: z
        .intersection(ModifyDependentsRequestSchema, DependencyTypeRequestSchema)
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidRemoveDependents = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/removeDependents',
    tags: ['Tasks'],
    summary: 'Unlink dependents from a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nUnlinks a set of dependents from this task.',
    successDescription: 'Successfully unlinked the specified tasks as dependents.',
  })
  .input(
    z.object({
      task_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: ModifyDependentsRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidAddProject = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/addProject',
    tags: ['Tasks'],
    summary: 'Add a project to a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nAdds the task to the specified project, in the optional location\nspecified. If no location arguments are given, the task will be added to\nthe end of the project.\n\n`addProject` can also be used to reorder a task within a project or\nsection that already contains it.\n\n**Positioning the task:**\n- Use `insert_before` or `insert_after` with a task ID to position relative to another task\n- Use `section` alone to add the task to the end of a section\n- Use `section` with `insert_after: null` to add to the **beginning** of a section\n- Use `section` with `insert_before: null` to add to the **end** of a section\n- Use `section` with `insert_before` or `insert_after` (non-null) to position relative to a task within that section. The anchor task must be in the specified section.\n\nAt most one of `insert_before` or `insert_after` should be specified (both cannot be used together).\n\nA task can have at most 20 projects multi-homed to it.\n\nReturns an empty data block.',
    successDescription: 'Successfully added the specified project to the task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: TaskAddProjectRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidRemoveProject = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/removeProject',
    tags: ['Tasks'],
    summary: 'Remove a project from a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nRemoves the task from the specified project. The task will still exist in\nthe system, but it will not be in the project anymore.\n\nReturns an empty data block.',
    successDescription: 'Successfully removed the specified project from the task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: TaskRemoveProjectRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidAddTag = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/addTag',
    tags: ['Tasks'],
    summary: 'Add a tag to a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nAdds a tag to a task. Returns an empty data block.',
    successDescription: 'Successfully added the specified tag to the task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: TaskAddTagRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidRemoveTag = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/removeTag',
    tags: ['Tasks'],
    summary: 'Remove a tag from a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nRemoves a tag from a task. Returns an empty data block.',
    successDescription: 'Successfully removed the specified tag from the task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: TaskRemoveTagRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidAddFollowers = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/addFollowers',
    tags: ['Tasks'],
    summary: 'Add followers to a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nAdds followers to a task. Returns an empty data block.\nEach task can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated task record, described above.',
    successDescription: 'Successfully added the specified followers to the task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
        )
        .exactOptional(),
      data: TaskAddFollowersRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TaskResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidRemoveFollowers = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/removeFollowers',
    tags: ['Tasks'],
    summary: 'Remove followers from a task',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nRemoves each of the specified followers from the task if they are following. Returns the complete, updated record for the affected task.',
    successDescription: 'Successfully removed the specified followers from the task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
        )
        .exactOptional(),
      data: TaskRemoveFollowersRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TaskResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidRollup = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/rollup',
    tags: ['Tasks'],
    summary: 'Roll up subtask dates for a task',
    description:
      "<b>Required scope: </b><code>tasks:write</code>\n\nCreates and returns a job that will asynchronously roll up the subtask dates for the subtask tree rooted at the task with the given `task_gid`. Each parent task's start and due dates are reconciled to cover its descendants' date range.",
    successStatus: 201,
    successDescription: "Successfully created a job to roll up the task's subtask dates.",
  })
  .input(
    z.object({
      task_gid: z.string(),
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

export const getTasksTaskGidTimeTrackingEntries = os
  .route({
    method: 'GET',
    path: '/tasks/{task_gid}/time_tracking_entries',
    tags: ['Time tracking entries'],
    summary: 'Get time tracking entries for a task',
    description:
      '<b>Required scope: </b><code>time_tracking_entries:read</code>\n\nReturns time tracking entries for a given task.',
    successDescription: 'Successfully retrieved the requested time tracking entries.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
                'assignee',
                'assignee.name',
                'attributable_to',
                'attributable_to.name',
                'attributable_to.resource_subtype',
                'categories',
                'categories.color',
                'categories.name',
                'created_by',
                'created_by.name',
                'duration_minutes',
                'entered_on',
                'offset',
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
      data: z.array(TimeTrackingEntryCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskGidTimeTrackingEntries = os
  .route({
    method: 'POST',
    path: '/tasks/{task_gid}/time_tracking_entries',
    tags: ['Time tracking entries'],
    summary: 'Create a time tracking entry',
    description:
      "Creates a time tracking entry on a given task.\n\nReturns the record of the newly created time tracking entry.\n\n#### Access requirements\n\nAccess to this endpoint has two levels:\n\n- **Endpoint access** requires time tracking to be available through the domain's plan\nor add-ons. A request from a domain without time tracking access returns a\n`402 Payment Required` error for every request to this endpoint.\n\n- **Field access** for some request fields requires the Timesheets and Budgets add-on.\nFields with this requirement are noted in the request schema. Including one of these\nfields without the add-on returns a `402 Payment Required` error, even when the rest of\nthe request is valid.\n\nBecause the field-level requirement is separate, the same endpoint may return `201` or\n`402` for the same domain depending on which fields are sent: a request that only uses\nfields available with endpoint access succeeds on any domain that meets the endpoint\nrequirement, while a request that includes a field requiring the add-on also requires\nthe add-on.",
    successStatus: 201,
    successDescription: 'Successfully created a time tracking entry for the task.',
  })
  .input(
    z.object({
      task_gid: z.string(),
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
                'approval_status',
                'assignee',
                'assignee.name',
                'attributable_to',
                'attributable_to.name',
                'attributable_to.resource_subtype',
                'billable_status',
                'categories',
                'categories.color',
                'categories.name',
                'created_at',
                'created_by',
                'created_by.name',
                'description',
                'duration_minutes',
                'entered_on',
                'task',
                'task.created_by',
                'task.name',
                'task.resource_subtype',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: CreateTimeTrackingEntryRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TimeTrackingEntryBaseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
