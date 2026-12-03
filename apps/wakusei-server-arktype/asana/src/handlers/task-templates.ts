import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  TaskTemplateCompactSchema,
  TaskTemplateInstantiateTaskRequestSchema,
  TaskTemplateResponseSchema,
} from '../components'

export const getTaskTemplates = os
  .route({
    method: 'GET',
    path: '/task_templates',
    tags: ['Task templates'],
    summary: 'Get multiple task templates',
    description:
      '<b>Required scope: </b><code>task_templates:read</code>\n\nReturns the compact task template records for some filtered set of task templates. You must specify a `project`',
    successDescription: 'Successfully retrieved requested task templates',
  })
  .input(
    type({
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
      'project?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_at' | 'created_by' | 'name' | 'offset' | 'path' | 'project' | 'template' | 'uri'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': type(TaskTemplateCompactSchema).array(), 'next_page?': NextPageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaskTemplatesTaskTemplateGid = os
  .route({
    method: 'GET',
    path: '/task_templates/{task_template_gid}',
    tags: ['Task templates'],
    summary: 'Get a task template',
    description:
      '<b>Required scope: </b><code>task_templates:read</code>\n\nReturns the complete task template record for a single task template.',
    successDescription: 'Successfully retrieved requested task template',
  })
  .input(
    type({
      task_template_gid: type('string'),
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
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'created_at' | 'created_by' | 'name' | 'project' | 'template'").array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': TaskTemplateResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTaskTemplatesTaskTemplateGid = os
  .route({
    method: 'DELETE',
    path: '/task_templates/{task_template_gid}',
    tags: ['Task templates'],
    summary: 'Delete a task template',
    description:
      'A specific, existing task template can be deleted by making a DELETE request on the URL for that task template. Returns an empty data record.',
    successDescription: 'Successfully deleted the specified task template.',
  })
  .input(
    type({
      task_template_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTaskTemplatesTaskTemplateGidInstantiateTask = os
  .route({
    method: 'POST',
    path: '/task_templates/{task_template_gid}/instantiateTask',
    tags: ['Task templates'],
    summary: 'Instantiate a task from a task template',
    description:
      'Creates and returns a job that will asynchronously handle the task instantiation.',
    successStatus: 201,
    successDescription: 'Successfully created the job to handle task instantiation.',
  })
  .input(
    type({
      task_template_gid: type('string'),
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
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      ),
      'data?': TaskTemplateInstantiateTaskRequestSchema,
    }),
  )
  .output(type({ 'data?': JobCompactSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
