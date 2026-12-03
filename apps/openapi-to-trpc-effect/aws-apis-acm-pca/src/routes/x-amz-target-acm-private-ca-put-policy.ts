import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAPutPolicyRouter = t.router({
  postXAmzTargetACMPrivateCAPutPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutPolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
