import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          public: Schema.Struct({
            customSessionKeys: Schema.Struct({
              value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
                description: 'Order Configuration criteria',
              }),
            })
              .pipe(
                Schema.withDecodingDefault(
                  Effect.succeed({ value: '{"state":"ES","orderType":"res"}' }),
                ),
              )
              .annotate({
                description: 'Contains every schema criteria. This is a serialized JSON object',
              }),
          }).annotate({ description: 'Object to register session criteria' }),
        }).annotate({ description: '' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
