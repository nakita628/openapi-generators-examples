import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UpdateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const updateProjectIdRouter = t.router({
  postUpdateProjectId: t.procedure
    .input(
      z.object({
        projectId: z.string().meta({ description: ' Unique project identifier. ' }),
        contents: z.string().meta({ description: ' Binary file data. ' }).exactOptional(),
      }),
    )
    .output(UpdateProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
