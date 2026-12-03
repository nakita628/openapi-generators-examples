import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      project_brief_gid: v.string(),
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: ProjectBriefResponseSchema })))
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
    v.object({
      project_brief_gid: v.string(),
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
      ),
      data: v.optional(ProjectBriefRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectBriefResponseSchema })))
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
    v.object({
      project_brief_gid: v.string(),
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
