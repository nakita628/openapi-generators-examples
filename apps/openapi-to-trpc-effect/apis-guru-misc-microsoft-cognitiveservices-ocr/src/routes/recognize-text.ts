import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const recognizeTextRouter = t.router({
  postRecognizeText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['Handwritten', 'Printed']),
          url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
