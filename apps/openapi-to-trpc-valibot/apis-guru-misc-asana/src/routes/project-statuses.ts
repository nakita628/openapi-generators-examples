import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmptyResponseSchema, ProjectStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const projectStatusesRouter = t.router({
  getProjectStatusesProjectStatusGid: t.procedure
    .input(
      v.object({
        project_status_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: ProjectStatusResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectStatusesProjectStatusGid: t.procedure
    .input(
      v.object({
        project_status_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
