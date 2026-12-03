import { os } from '@orpc/server'
import * as v from 'valibot'
import { NextPageSchema, TaskCompactSchema, UserTaskListCompactSchema } from '../components'

export const getUserTaskListsUserTaskListGidTasks = os
  .route({
    method: 'GET',
    path: '/user_task_lists/{user_task_list_gid}/tasks',
    tags: ['Tasks'],
    summary: 'Get tasks from a user task list',
    description:
      '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact list of tasks in a user’s My Tasks list.\n*Note: Access control is enforced for this endpoint as with all Asana API endpoints, meaning a user’s private tasks will be filtered out if the API-authenticated user does not have access to them.*\n*Note: Both complete and incomplete tasks are returned by default unless they are filtered out (for example, setting `completed_since=now` will return only incomplete tasks, which is the default view for “My Tasks” in Asana.)*',
    successDescription: "Successfully retrieved the user task list's tasks.",
  })
  .input(
    v.object({
      user_task_list_gid: v.string(),
      completed_since: v.optional(v.string()),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(TaskCompactSchema), next_page: NextPageSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserTaskListsUserTaskListGid = os
  .route({
    method: 'GET',
    path: '/user_task_lists/{user_task_list_gid}',
    tags: ['User task lists'],
    summary: 'Get a user task list',
    description:
      '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the full record for a user task list.',
    successDescription: 'Successfully retrieved the user task list.',
  })
  .input(
    v.object({
      user_task_list_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['name', 'owner', 'workspace'])),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: UserTaskListCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
