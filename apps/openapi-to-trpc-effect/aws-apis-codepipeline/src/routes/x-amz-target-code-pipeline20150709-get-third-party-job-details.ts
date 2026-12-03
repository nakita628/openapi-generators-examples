import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetThirdPartyJobDetailsInputSchema,
  GetThirdPartyJobDetailsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetThirdPartyJobDetailsRouter = t.router({
  postXAmzTargetCodePipeline20150709GetThirdPartyJobDetails: t.procedure
    .input(Schema.toStandardSchemaV1(GetThirdPartyJobDetailsInputSchema))
    .output(Schema.toStandardSchemaV1(GetThirdPartyJobDetailsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
