import { os } from '@orpc/server'
import { type } from 'arktype'
import { JobCompactSchema } from '../components'

export const getJobsJobGid = os
  .route({
    method: 'GET',
    path: '/jobs/{job_gid}',
    tags: ['Jobs'],
    summary: 'Get a job by id',
    description:
      '<b>Required scope: </b><code>jobs:read</code>\n\nReturns the full record for a job.',
    successDescription: 'Successfully retrieved Job.',
  })
  .input(
    type({
      job_gid: type('string'),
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
    }),
  )
  .output(type({ 'data?': JobCompactSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
