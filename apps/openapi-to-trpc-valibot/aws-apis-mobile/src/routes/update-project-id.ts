import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UpdateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const updateProjectIdRouter = t.router({
  postUpdateProjectId: t.procedure
    .input(
      v.object({
        projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')),
        contents: v.optional(v.pipe(v.string(), v.description(' Binary file data. '))),
      }),
    )
    .output(UpdateProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
