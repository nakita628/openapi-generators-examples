import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UsernameSchema } from '../components'

const t = initTRPC.create()

export const resetRouter = t.router({
  postReset: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: UsernameSchema })))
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
