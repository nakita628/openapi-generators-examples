import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAccountPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteAccountPolicyRouter = t.router({
  postXAmzTargetLogs20140328DeleteAccountPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAccountPolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
