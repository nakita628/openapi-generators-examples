import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const checkoutRouter = t.router({
  getCheckoutChangeToAnonymousUserOrderFormId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
