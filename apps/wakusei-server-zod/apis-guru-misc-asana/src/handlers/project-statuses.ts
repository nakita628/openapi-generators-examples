import { os } from '@orpc/server'
import * as z from 'zod'
import { EmptyResponseSchema, ProjectStatusResponseSchema } from '../components'

export const getProjectStatusesProjectStatusGid = os
  .route({
    method: 'GET',
    path: '/project_statuses/{project_status_gid}',
    tags: ['Project statuses'],
    summary: 'Get a project status',
    description:
      '*Deprecated: new integrations should prefer the `/status_updates/{status_gid}` route.*\n\nReturns the complete record for a single status update.',
    successDescription: "Successfully retrieved the specified project's status updates.",
  })
  .input(
    z.object({
      project_status_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectStatusResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectStatusesProjectStatusGid = os
  .route({
    method: 'DELETE',
    path: '/project_statuses/{project_status_gid}',
    tags: ['Project statuses'],
    summary: 'Delete a project status',
    description:
      '*Deprecated: new integrations should prefer the `/status_updates/{status_gid}` route.*\n\nDeletes a specific, existing project status update.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified project status.',
  })
  .input(
    z.object({
      project_status_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
