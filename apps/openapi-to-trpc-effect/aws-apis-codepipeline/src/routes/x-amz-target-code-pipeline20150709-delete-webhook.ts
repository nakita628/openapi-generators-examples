import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWebhookInputSchema, DeleteWebhookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709DeleteWebhookRouter = t.router({
  postXAmzTargetCodePipeline20150709DeleteWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWebhookInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteWebhookOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
