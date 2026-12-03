import { initTRPC, TRPCError } from '@trpc/server'
import { GetTerminologyRequestSchema, GetTerminologyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701GetTerminologyRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701GetTerminology: t.procedure
    .input(GetTerminologyRequestSchema)
    .output(GetTerminologyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
