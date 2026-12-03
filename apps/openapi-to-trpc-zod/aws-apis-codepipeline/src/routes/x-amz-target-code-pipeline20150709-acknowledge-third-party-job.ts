import { initTRPC, TRPCError } from '@trpc/server'
import {
  AcknowledgeThirdPartyJobInputSchema,
  AcknowledgeThirdPartyJobOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobRouter = t.router({
  postXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJob: t.procedure
    .input(AcknowledgeThirdPartyJobInputSchema)
    .output(AcknowledgeThirdPartyJobOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
