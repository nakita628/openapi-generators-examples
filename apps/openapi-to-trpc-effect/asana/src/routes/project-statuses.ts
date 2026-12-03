import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptyResponseSchema, ProjectStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const projectStatusesRouter = t.router({
  getProjectStatusesProjectStatusGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_status_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'author',
                'author.name',
                'color',
                'created_at',
                'created_by',
                'created_by.name',
                'html_text',
                'modified_at',
                'text',
                'title',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectStatusResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectStatusesProjectStatusGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_status_gid: Schema.String,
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
})
