import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      project_template_gid: z.string(),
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
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectTemplateResponseSchema.exactOptional() }))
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
    z.object({
      project_template_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      workspace: z.string().exactOptional(),
      team: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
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
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(ProjectTemplateCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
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
    z.object({
      project_template_gid: z.string(),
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
      data: ProjectTemplateInstantiateProjectRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: JobCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
