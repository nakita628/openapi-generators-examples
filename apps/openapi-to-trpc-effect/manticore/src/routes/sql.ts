import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SqlResponseSchema } from '../components'

const t = initTRPC.create()

export const sqlRouter = t.router({
  postSql: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw_response: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SqlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
