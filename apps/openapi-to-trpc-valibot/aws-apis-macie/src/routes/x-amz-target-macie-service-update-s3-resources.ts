import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateS3ResourcesRequestSchema, UpdateS3ResourcesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceUpdateS3ResourcesRouter = t.router({
  postXAmzTargetMacieServiceUpdateS3Resources: t.procedure
    .input(UpdateS3ResourcesRequestSchema)
    .output(UpdateS3ResourcesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
