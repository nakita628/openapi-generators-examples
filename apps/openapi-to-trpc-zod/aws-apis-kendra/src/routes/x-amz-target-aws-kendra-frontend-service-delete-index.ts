import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteIndexRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteIndexRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteIndex: t.procedure
    .input(DeleteIndexRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
