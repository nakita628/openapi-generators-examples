import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OkSchema } from '../components'

const t = initTRPC.create()

export const inboxRouter = t.router({
  postInboxUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['someplayer'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
