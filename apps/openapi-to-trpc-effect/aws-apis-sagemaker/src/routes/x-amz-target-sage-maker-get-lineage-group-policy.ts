import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLineageGroupPolicyRequestSchema,
  GetLineageGroupPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerGetLineageGroupPolicyRouter = t.router({
  postXAmzTargetSageMakerGetLineageGroupPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetLineageGroupPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLineageGroupPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
