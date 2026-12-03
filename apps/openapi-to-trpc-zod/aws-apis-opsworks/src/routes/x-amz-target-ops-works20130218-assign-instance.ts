import { initTRPC, TRPCError } from '@trpc/server'
import { AssignInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218AssignInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218AssignInstance: t.procedure
    .input(AssignInstanceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
