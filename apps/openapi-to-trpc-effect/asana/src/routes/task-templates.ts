import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  TaskTemplateCompactSchema,
  TaskTemplateInstantiateTaskRequestSchema,
  TaskTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const taskTemplatesRouter = t.router({
  getTaskTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          project: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'created_by',
                'name',
                'offset',
                'path',
                'project',
                'template',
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
          data: Schema.optionalKey(Schema.Array(TaskTemplateCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTemplatesTaskTemplateGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_template_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['created_at', 'created_by', 'name', 'project', 'template']),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(TaskTemplateResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaskTemplatesTaskTemplateGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_template_gid: Schema.String,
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
  postTaskTemplatesTaskTemplateGidInstantiateTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_template_gid: Schema.String,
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
          data: Schema.optionalKey(TaskTemplateInstantiateTaskRequestSchema),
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
