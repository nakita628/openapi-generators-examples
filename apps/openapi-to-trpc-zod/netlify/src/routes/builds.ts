import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BuildSchema } from '../components'

const t = initTRPC.create()

export const buildsRouter = t.router({
  getBuildsBuildId: t.procedure
    .input(z.object({ build_id: z.string() }))
    .output(BuildSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildsBuildIdLog: t.procedure.input(z.object({ build_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBuildsBuildIdStart: t.procedure
    .input(
      z.object({
        build_id: z.string(),
        buildbot_version: z.string().exactOptional(),
        build_version: z.string().exactOptional(),
        task_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
