import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterInstanceRequestSchema, RegisterInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218RegisterInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218RegisterInstance: t.procedure
    .input(RegisterInstanceRequestSchema)
    .output(RegisterInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
