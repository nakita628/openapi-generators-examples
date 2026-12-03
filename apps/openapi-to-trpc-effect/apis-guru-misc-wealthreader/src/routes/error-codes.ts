import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ErrorCodesSchema } from '../components'

const t = initTRPC.create()

export const errorCodesRouter = t.router({
  getErrorCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.Literals(['es', 'en']).pipe(
            Schema.withDecodingDefault(Effect.succeed('es')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ErrorCodesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
