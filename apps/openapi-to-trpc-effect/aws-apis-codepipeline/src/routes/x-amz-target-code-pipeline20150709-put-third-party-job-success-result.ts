import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutThirdPartyJobSuccessResultInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultRouter = t.router({
  postXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResult: t.procedure
    .input(Schema.toStandardSchemaV1(PutThirdPartyJobSuccessResultInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
