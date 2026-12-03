import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DeletePolicyRouter = t.router({
  postXAmzTargetAWSFMS20180101DeletePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
