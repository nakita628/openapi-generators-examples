import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptyResponseSchema, ProjectStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const projectStatusesRouter = t.router({
  getProjectStatusesProjectStatusGid: t.procedure
    .input(
      z.object({
        project_status_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectStatusResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectStatusesProjectStatusGid: t.procedure
    .input(z.object({ project_status_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
