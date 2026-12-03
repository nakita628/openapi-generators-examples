import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProjectRequestSchema, DeleteProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419DeleteProjectRouter = t.router({
  postXAmzTargetCodeStar20170419DeleteProject: t.procedure
    .input(DeleteProjectRequestSchema)
    .output(DeleteProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
