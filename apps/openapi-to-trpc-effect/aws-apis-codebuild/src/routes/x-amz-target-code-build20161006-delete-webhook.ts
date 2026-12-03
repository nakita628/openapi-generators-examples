import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWebhookInputSchema, DeleteWebhookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteWebhookRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWebhookInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteWebhookOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
