import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      job_gid: z.string(),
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
