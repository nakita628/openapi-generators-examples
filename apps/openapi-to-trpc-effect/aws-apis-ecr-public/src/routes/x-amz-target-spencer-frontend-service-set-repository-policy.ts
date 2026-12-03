import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetRepositoryPolicyRequestSchema, SetRepositoryPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceSetRepositoryPolicyRouter = t.router({
  postXAmzTargetSpencerFrontendServiceSetRepositoryPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(SetRepositoryPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(SetRepositoryPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
