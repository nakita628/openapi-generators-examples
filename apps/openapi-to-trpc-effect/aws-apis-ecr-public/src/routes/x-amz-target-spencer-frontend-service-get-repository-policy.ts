import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRepositoryPolicyRequestSchema, GetRepositoryPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceGetRepositoryPolicyRouter = t.router({
  postXAmzTargetSpencerFrontendServiceGetRepositoryPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetRepositoryPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRepositoryPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
