import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const base64Router = t.router({
  getBase64Value: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('SFRUUEJJTiBpcyBhd2Vzb21l')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
