import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  NextPageSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  SectionTaskInsertRequestSchema,
  TaskCompactSchema,
} from '../components'

export const getSectionsSectionGid = os
  .route({
    method: 'GET',
    path: '/sections/{section_gid}',
    tags: ['Sections'],
    summary: 'Get a section',
    description:
      '<b>Required scope: </b><code>projects:read</code>\n\nReturns the complete record for a single section.',
    successDescription: 'Successfully retrieved section.',
  })
  .input(
    v.object({
      section_gid: v.string(),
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
          v.array(
            v.picklist([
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: SectionResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSectionsSectionGid = os
  .route({
    method: 'PUT',
    path: '/sections/{section_gid}',
    tags: ['Sections'],
    summary: 'Update a section',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing section can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged. (note that\nat this time, the only field that can be updated is the `name` field.)\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated section record.',
    successDescription: 'Successfully updated the specified section.',
  })
  .input(
    v.object({
      section_gid: v.string(),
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
          v.array(
            v.picklist([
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
      ),
      data: v.optional(SectionRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: SectionResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSectionsSectionGid = os
  .route({
    method: 'DELETE',
    path: '/sections/{section_gid}',
    tags: ['Sections'],
    summary: 'Delete a section',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing section can be deleted by making a DELETE request on\nthe URL for that section.\n\nNote that sections must be empty to be deleted.\n\nThe last remaining section cannot be deleted.\n\nReturns an empty data block.',
    successDescription: 'Successfully deleted the specified section.',
  })
  .input(
    v.object({
      section_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSectionsSectionGidAddTask = os
  .route({
    method: 'POST',
    path: '/sections/{section_gid}/addTask',
    tags: ['Sections'],
    summary: 'Add task to section',
    description:
      '<b>Required scope: </b><code>tasks:write</code>\n\nAdd a task to a specific, existing section. This will remove the task from other sections of the project.\n\nThe task will be inserted at the top of a section unless an insert_before or insert_after parameter is declared.\n\nThis does not work for separators (tasks with the resource_subtype of section).',
    successDescription: 'Successfully added the task.',
  })
  .input(
    v.object({
      section_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(SectionTaskInsertRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsSectionGidTasks = os
  .route({
    method: 'GET',
    path: '/sections/{section_gid}/tasks',
    tags: ['Tasks'],
    summary: 'Get tasks from a section',
    description:
      '<b>Required scope: </b><code>tasks:read</code>\n\n*Board view only*: Returns the compact section records for all tasks within the given section.',
    successDescription: "Successfully retrieved the section's tasks.",
  })
  .input(
    v.object({
      section_gid: v.string(),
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
      completed_since: v.optional(v.string()),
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
