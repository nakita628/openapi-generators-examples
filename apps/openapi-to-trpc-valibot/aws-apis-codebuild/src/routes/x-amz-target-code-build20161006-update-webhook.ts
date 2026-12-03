import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateWebhookInputSchema, UpdateWebhookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006UpdateWebhookRouter = t.router({
  postXAmzTargetCodeBuild20161006UpdateWebhook: t.procedure
    .input(UpdateWebhookInputSchema)
    .output(UpdateWebhookOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
