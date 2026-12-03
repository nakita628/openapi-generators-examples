import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112PutResourcePolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112PutResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutResourcePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutResourcePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
