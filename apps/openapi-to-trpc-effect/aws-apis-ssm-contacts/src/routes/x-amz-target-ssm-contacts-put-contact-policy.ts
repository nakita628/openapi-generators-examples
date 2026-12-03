import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutContactPolicyRequestSchema, PutContactPolicyResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsPutContactPolicyRouter = t.router({
  postXAmzTargetSSMContactsPutContactPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutContactPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutContactPolicyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
