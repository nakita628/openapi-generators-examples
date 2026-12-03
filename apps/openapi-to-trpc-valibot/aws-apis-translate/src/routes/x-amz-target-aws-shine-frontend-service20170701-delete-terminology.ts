import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTerminologyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701DeleteTerminologyRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701DeleteTerminology: t.procedure
    .input(DeleteTerminologyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
