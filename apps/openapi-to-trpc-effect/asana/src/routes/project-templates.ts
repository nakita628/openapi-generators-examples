import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_template_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectTemplateResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectTemplatesProjectTemplateGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_template_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          workspace: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ProjectTemplateCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectTemplatesProjectTemplateGidInstantiateProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_template_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(ProjectTemplateInstantiateProjectRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
