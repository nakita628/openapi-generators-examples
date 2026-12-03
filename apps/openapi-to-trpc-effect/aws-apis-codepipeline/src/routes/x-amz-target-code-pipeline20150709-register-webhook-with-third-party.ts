import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterWebhookWithThirdPartyInputSchema,
  RegisterWebhookWithThirdPartyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyRouter = t.router({
  postXAmzTargetCodePipeline20150709RegisterWebhookWithThirdParty: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterWebhookWithThirdPartyInputSchema))
    .output(Schema.toStandardSchemaV1(RegisterWebhookWithThirdPartyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
