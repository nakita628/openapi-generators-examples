import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterWebhookWithThirdPartyInputSchema,
  RegisterWebhookWithThirdPartyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyRouter = t.router({
  postXAmzTargetCodePipeline20150709RegisterWebhookWithThirdParty: t.procedure
    .input(RegisterWebhookWithThirdPartyInputSchema)
    .output(RegisterWebhookWithThirdPartyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
