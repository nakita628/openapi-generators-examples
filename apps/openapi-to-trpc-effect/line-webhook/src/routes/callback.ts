import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CallbackRequestSchema } from '../components'

const t = initTRPC.create()

export const callbackRouter = t.router({
  postCallback: t.procedure
    .input(Schema.toStandardSchemaV1(CallbackRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'dummy response', jsonSchemaExamples: ['OK'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
