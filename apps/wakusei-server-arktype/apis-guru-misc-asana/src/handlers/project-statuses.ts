import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      project_status_gid: type('string'),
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
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': ProjectStatusResponseSchema }))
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
    type({
      project_status_gid: type('string'),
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
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
