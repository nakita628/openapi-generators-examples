import { initTRPC, TRPCError } from '@trpc/server'
import { CreateInstanceRequestSchema, CreateInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateInstance: t.procedure
    .input(CreateInstanceRequestSchema)
    .output(CreateInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
