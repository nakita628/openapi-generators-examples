import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutWebhookInputSchema, PutWebhookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutWebhookRouter = t.router({
  postXAmzTargetCodePipeline20150709PutWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(PutWebhookInputSchema))
    .output(Schema.toStandardSchemaV1(PutWebhookOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
