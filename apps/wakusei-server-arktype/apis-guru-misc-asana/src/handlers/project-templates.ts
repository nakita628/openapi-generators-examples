import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  JobCompactSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
} from '../components'

export const getProjectTemplates = os
  .route({
    method: 'GET',
    path: '/project_templates',
    tags: ['Project templates'],
    summary: 'Get multiple project templates',
    description:
      'Returns the compact project template records for all project templates in the given team or workspace.',
    successDescription:
      "Successfully retrieved the requested team's or workspace's project templates.",
  })
  .input(
    type({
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
      'workspace?': type('string'),
      'team?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(ProjectTemplateCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectTemplatesProjectTemplateGid = os
  .route({
    method: 'GET',
    path: '/project_templates/{project_template_gid}',
    tags: ['Project templates'],
    summary: 'Get a project template',
    description: 'Returns the complete project template record for a single project template.',
    successDescription: 'Successfully retrieved the requested project template.',
  })
  .input(
    type({
      project_template_gid: type('string'),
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
  .output(type({ 'data?': ProjectTemplateResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectTemplatesProjectTemplateGidInstantiateProject = os
  .route({
    method: 'POST',
    path: '/project_templates/{project_template_gid}/instantiateProject',
    tags: ['Project templates'],
    summary: 'Instantiate a project from a project template',
    description:
      'Creates and returns a job that will asynchronously handle the project instantiation.\n\nTo form this request, it is recommended to first make a request to [get a project template](/docs/get-a-project-template). Then, from the response, copy the `gid` from the object in the `requested_dates` array. This `gid` should be used in `requested_dates` to instantiate a project.\n\n_Note: The body of this request will differ if your workspace is an organization. To determine if your workspace is an organization, use the [is_organization](/docs/workspace) parameter._',
    successStatus: 201,
    successDescription: 'Successfully created the job to handle project instantiation.',
  })
  .input(
    type({
      project_template_gid: type('string'),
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
      'data?': ProjectTemplateInstantiateProjectRequestSchema,
    }),
  )
  .output(type({ 'data?': JobCompactSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
