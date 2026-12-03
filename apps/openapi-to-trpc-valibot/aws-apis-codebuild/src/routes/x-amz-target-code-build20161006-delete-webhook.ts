import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWebhookInputSchema, DeleteWebhookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteWebhookRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteWebhook: t.procedure
    .input(DeleteWebhookInputSchema)
    .output(DeleteWebhookOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
