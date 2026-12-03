import { initTRPC, TRPCError } from '@trpc/server'
import { PutWebhookInputSchema, PutWebhookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutWebhookRouter = t.router({
  postXAmzTargetCodePipeline20150709PutWebhook: t.procedure
    .input(PutWebhookInputSchema)
    .output(PutWebhookOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
