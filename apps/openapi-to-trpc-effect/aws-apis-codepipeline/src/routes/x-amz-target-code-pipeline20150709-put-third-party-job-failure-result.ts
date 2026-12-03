import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutThirdPartyJobFailureResultInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultRouter = t.router({
  postXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResult: t.procedure
    .input(Schema.toStandardSchemaV1(PutThirdPartyJobFailureResultInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
