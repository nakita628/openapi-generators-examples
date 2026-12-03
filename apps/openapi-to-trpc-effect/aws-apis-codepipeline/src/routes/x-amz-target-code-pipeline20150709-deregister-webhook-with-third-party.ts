import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterWebhookWithThirdPartyInputSchema,
  DeregisterWebhookWithThirdPartyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyRouter = t.router({
  postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdParty: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterWebhookWithThirdPartyInputSchema))
    .output(Schema.toStandardSchemaV1(DeregisterWebhookWithThirdPartyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
