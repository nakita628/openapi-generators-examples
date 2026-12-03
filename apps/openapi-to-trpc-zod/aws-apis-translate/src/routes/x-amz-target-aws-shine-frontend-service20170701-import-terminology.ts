import { initTRPC, TRPCError } from '@trpc/server'
import { ImportTerminologyRequestSchema, ImportTerminologyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ImportTerminologyRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ImportTerminology: t.procedure
    .input(ImportTerminologyRequestSchema)
    .output(ImportTerminologyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
