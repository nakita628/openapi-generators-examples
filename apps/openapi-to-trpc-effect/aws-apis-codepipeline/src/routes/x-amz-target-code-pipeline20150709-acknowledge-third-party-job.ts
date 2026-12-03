import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcknowledgeThirdPartyJobInputSchema,
  AcknowledgeThirdPartyJobOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobRouter = t.router({
  postXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJob: t.procedure
    .input(Schema.toStandardSchemaV1(AcknowledgeThirdPartyJobInputSchema))
    .output(Schema.toStandardSchemaV1(AcknowledgeThirdPartyJobOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
