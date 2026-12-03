import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JobCompactSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsJobGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_gid: Schema.String,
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
