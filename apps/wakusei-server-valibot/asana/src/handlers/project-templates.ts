import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
} from '../components'

export const getProjectTemplatesProjectTemplateGid = os
  .route({
    method: 'GET',
    path: '/project_templates/{project_template_gid}',
    tags: ['Project templates'],
    summary: 'Get a project template',
    description:
      '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the complete project template record for a single project template.',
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
          v.array(
            v.picklist([
              'color',
              'description',
              'html_description',
              'name',
              'owner',
              'public',
              'requested_dates',
              'requested_dates.description',
              'requested_dates.name',
              'requested_roles',
              'requested_roles.name',
              'team',
              'team.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: ProjectTemplateResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectTemplatesProjectTemplateGid = os
  .route({
    method: 'DELETE',
    path: '/project_templates/{project_template_gid}',
    tags: ['Project templates'],
    summary: 'Delete a project template',
    description:
      'A specific, existing project template can be deleted by making a DELETE request on the URL for that project template.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified project template.',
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
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectTemplates = os
  .route({
    method: 'GET',
    path: '/project_templates',
    tags: ['Project templates'],
    summary: 'Get multiple project templates',
    description:
      '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the compact project template records for all project templates in the given team or workspace.',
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
      workspace: v.optional(v.string()),
      team: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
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
              'color',
              'description',
              'html_description',
              'name',
              'offset',
              'owner',
              'path',
              'public',
              'requested_dates',
              'requested_dates.description',
              'requested_dates.name',
              'requested_roles',
              'requested_roles.name',
              'team',
              'team.name',
              'uri',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(ProjectTemplateCompactSchema), next_page: NextPageSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectTemplatesProjectTemplateGidInstantiateProject = os
  .route({
    method: 'POST',
    path: '/project_templates/{project_template_gid}/instantiateProject',
    tags: ['Project templates'],
    summary: 'Instantiate a project from a project template',
    description:
      '<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously handle the project instantiation.\n\nTo form this request, it is recommended to first make a request to [get a project template](/reference/getprojecttemplate). Then, from the response, copy the `gid` from the object in the `requested_dates` array. This `gid` should be used in `requested_dates` to instantiate a project.\n\n_Note: The body of this request will differ if your workspace is an organization. To determine if your workspace is an organization, use the [is_organization](/reference/workspaces) parameter._',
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
          v.array(
            v.picklist([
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
      ),
      data: v.optional(ProjectTemplateInstantiateProjectRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: JobCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
