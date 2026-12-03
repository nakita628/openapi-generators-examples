import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateWebhookInputSchema, UpdateWebhookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006UpdateWebhookRouter = t.router({
  postXAmzTargetCodeBuild20161006UpdateWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWebhookInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateWebhookOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
