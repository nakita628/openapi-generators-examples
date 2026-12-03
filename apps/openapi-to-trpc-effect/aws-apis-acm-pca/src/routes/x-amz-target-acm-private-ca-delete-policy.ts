import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCADeletePolicyRouter = t.router({
  postXAmzTargetACMPrivateCADeletePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
