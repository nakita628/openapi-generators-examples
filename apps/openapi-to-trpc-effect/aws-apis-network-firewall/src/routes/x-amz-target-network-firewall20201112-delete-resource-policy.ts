import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DeleteResourcePolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DeleteResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResourcePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteResourcePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
