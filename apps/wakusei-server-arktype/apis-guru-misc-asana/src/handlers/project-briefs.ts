import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
} from '../components'

export const getProjectBriefsProjectBriefGid = os
  .route({
    method: 'GET',
    path: '/project_briefs/{project_brief_gid}',
    tags: ['Project briefs'],
    summary: 'Get a project brief',
    description: 'Get the full record for a project brief.',
    successDescription: 'Successfully retrieved the record for a project brief.',
  })
  .input(
    type({
      project_brief_gid: type('string'),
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
  .output(type({ 'data?': ProjectBriefResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectBriefsProjectBriefGid = os
  .route({
    method: 'PUT',
    path: '/project_briefs/{project_brief_gid}',
    tags: ['Project briefs'],
    summary: 'Update a project brief',
    description:
      'An existing project brief can be updated by making a PUT request on the URL for\nthat project brief. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated project brief record.',
    successDescription: 'Successfully updated the project brief.',
  })
  .input(
    type({
      project_brief_gid: type('string'),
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
      'data?': ProjectBriefRequestSchema,
    }),
  )
  .output(type({ 'data?': ProjectBriefResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectBriefsProjectBriefGid = os
  .route({
    method: 'DELETE',
    path: '/project_briefs/{project_brief_gid}',
    tags: ['Project briefs'],
    summary: 'Delete a project brief',
    description: 'Deletes a specific, existing project brief.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified project brief.',
  })
  .input(
    type({
      project_brief_gid: type('string'),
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
