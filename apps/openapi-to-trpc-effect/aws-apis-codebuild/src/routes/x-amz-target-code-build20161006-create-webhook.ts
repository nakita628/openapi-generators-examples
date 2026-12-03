import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWebhookInputSchema, CreateWebhookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006CreateWebhookRouter = t.router({
  postXAmzTargetCodeBuild20161006CreateWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebhookInputSchema))
    .output(Schema.toStandardSchemaV1(CreateWebhookOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
