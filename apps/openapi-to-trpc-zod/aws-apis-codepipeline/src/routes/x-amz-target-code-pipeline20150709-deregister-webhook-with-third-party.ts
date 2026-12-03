import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterWebhookWithThirdPartyInputSchema,
  DeregisterWebhookWithThirdPartyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyRouter = t.router({
  postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdParty: t.procedure
    .input(DeregisterWebhookWithThirdPartyInputSchema)
    .output(DeregisterWebhookWithThirdPartyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
