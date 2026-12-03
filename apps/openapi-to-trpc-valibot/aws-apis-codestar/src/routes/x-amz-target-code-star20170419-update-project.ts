import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateProjectRequestSchema, UpdateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419UpdateProjectRouter = t.router({
  postXAmzTargetCodeStar20170419UpdateProject: t.procedure
    .input(UpdateProjectRequestSchema)
    .output(UpdateProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
