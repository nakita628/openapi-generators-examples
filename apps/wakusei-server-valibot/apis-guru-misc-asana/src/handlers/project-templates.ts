import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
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
      workspace: v.optional(v.string()),
      team: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ProjectTemplateCompactSchema) })))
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
    v.object({
      project_template_gid: v.string(),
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
  .output(v.partial(v.object({ data: ProjectTemplateResponseSchema })))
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
    v.object({
      project_template_gid: v.string(),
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
      data: v.optional(ProjectTemplateInstantiateProjectRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: JobCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
