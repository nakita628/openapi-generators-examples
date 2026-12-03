import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const voiceRouter = t.router({
  postVoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to: Schema.String,
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ),
          xml: Schema.optionalKey(Schema.Literals([1, 0])),
          from: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
