import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutKeyPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServicePutKeyPolicyRouter = t.router({
  postXAmzTargetTrentServicePutKeyPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutKeyPolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
