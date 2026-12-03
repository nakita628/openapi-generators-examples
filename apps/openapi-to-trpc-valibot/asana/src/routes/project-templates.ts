import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectTemplatesRouter = t.router({
  getProjectTemplatesProjectTemplateGid: t.procedure
    .input(
      v.object({
        project_template_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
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
      }),
    )
    .output(v.partial(v.object({ data: ProjectTemplateResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectTemplatesProjectTemplateGid: t.procedure
    .input(v.object({ project_template_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          workspace: v.string(),
          team: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.string(),
          opt_fields: v.array(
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
        }),
      ),
    )
    .output(
      v.partial(
        v.object({ data: v.array(ProjectTemplateCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectTemplatesProjectTemplateGidInstantiateProject: t.procedure
    .input(
      v.object({
        project_template_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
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
        data: v.optional(ProjectTemplateInstantiateProjectRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: JobCompactSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
