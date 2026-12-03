import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAppRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateAppRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateApp: t.procedure
    .input(UpdateAppRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
