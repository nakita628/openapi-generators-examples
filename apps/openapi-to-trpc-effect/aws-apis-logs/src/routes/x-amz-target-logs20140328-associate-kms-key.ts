import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateKmsKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328AssociateKmsKeyRouter = t.router({
  postXAmzTargetLogs20140328AssociateKmsKey: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateKmsKeyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
