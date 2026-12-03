import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      project_status_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: ProjectStatusResponseSchema })))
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
    v.object({
      project_status_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
