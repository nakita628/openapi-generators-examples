import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DeleteResourcePolicyRouter = t.router({
  postXAmzTargetComprehend20171127DeleteResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResourcePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteResourcePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
