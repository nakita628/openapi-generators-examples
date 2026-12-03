import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWebhookInputSchema, CreateWebhookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006CreateWebhookRouter = t.router({
  postXAmzTargetCodeBuild20161006CreateWebhook: t.procedure
    .input(CreateWebhookInputSchema)
    .output(CreateWebhookOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
