import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTerminologyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701DeleteTerminologyRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701DeleteTerminology: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTerminologyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
