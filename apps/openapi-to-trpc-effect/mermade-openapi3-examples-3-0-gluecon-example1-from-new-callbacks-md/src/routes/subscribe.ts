import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const subscribeRouter = t.router({
  postSubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
