import { initTRPC, TRPCError } from '@trpc/server'
import { AcceptPageRequestSchema, AcceptPageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsAcceptPageRouter = t.router({
  postXAmzTargetSSMContactsAcceptPage: t.procedure
    .input(AcceptPageRequestSchema)
    .output(AcceptPageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
