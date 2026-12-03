import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BuildSchema } from '../components'

const t = initTRPC.create()

export const buildsRouter = t.router({
  getBuildsBuildId: t.procedure
    .input(v.object({ build_id: v.string() }))
    .output(BuildSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildsBuildIdLog: t.procedure.input(v.object({ build_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBuildsBuildIdStart: t.procedure
    .input(
      v.object({
        build_id: v.string(),
        buildbot_version: v.optional(v.string()),
        build_version: v.optional(v.string()),
        task_id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
