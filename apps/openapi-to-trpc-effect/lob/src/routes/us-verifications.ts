import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { UsVerificationSchema, UsVerificationsWritableSchema } from '../components'

const t = initTRPC.create()

export const usVerificationsRouter = t.router({
  postUsVerifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          case: Schema.Literals(['upper', 'proper']).pipe(
            Schema.withDecodingDefault(Effect.succeed('upper')),
          ),
          body: UsVerificationsWritableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsVerificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
