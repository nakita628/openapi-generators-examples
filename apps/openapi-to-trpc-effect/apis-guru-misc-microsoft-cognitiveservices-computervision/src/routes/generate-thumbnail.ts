import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const generateThumbnailRouter = t.router({
  postGenerateThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1024),
          ),
          height: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1024),
          ),
          smartCropping: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
