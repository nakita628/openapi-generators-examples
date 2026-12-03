import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      project_brief_gid: z.string(),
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
                'html_text',
                'permalink_url',
                'project',
                'project.name',
                'project.resource_subtype',
                'text',
                'title',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectBriefResponseSchema.exactOptional() }))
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
    z.object({
      project_brief_gid: z.string(),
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
                'html_text',
                'permalink_url',
                'project',
                'project.name',
                'project.resource_subtype',
                'text',
                'title',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: ProjectBriefRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectBriefResponseSchema.exactOptional() }))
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
    z.object({
      project_brief_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
