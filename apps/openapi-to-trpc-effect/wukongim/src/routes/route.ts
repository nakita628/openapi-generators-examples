import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BatchIMAddressResponseSchema, IMAddressResponseSchema } from '../components'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          intranet: Schema.Literals([0, 1]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IMAddressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRouteBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          intranet: Schema.Literals([0, 1]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          body: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['user1', 'user2', 'user3']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BatchIMAddressResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
