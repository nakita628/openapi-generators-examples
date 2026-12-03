import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetContactPolicyRequestSchema, GetContactPolicyResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsGetContactPolicyRouter = t.router({
  postXAmzTargetSSMContactsGetContactPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetContactPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContactPolicyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
