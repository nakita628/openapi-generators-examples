import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateKmsKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DisassociateKmsKeyRouter = t.router({
  postXAmzTargetLogs20140328DisassociateKmsKey: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateKmsKeyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
