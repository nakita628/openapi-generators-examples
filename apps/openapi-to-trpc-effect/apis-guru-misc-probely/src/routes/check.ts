import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmailTokenSchema } from '../components'

const t = initTRPC.create()

export const checkRouter = t.router({
  postCheck: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: EmailTokenSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
