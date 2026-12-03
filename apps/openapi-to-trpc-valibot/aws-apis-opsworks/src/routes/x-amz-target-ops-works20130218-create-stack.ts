import { initTRPC, TRPCError } from '@trpc/server'
import { CreateStackRequestSchema, CreateStackResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateStackRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateStack: t.procedure
    .input(CreateStackRequestSchema)
    .output(CreateStackResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
