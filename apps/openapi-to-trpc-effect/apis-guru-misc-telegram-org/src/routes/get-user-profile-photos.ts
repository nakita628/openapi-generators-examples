import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { UserProfilePhotosSchema } from '../components'

const t = initTRPC.create()

export const getUserProfilePhotosRouter = t.router({
  postGetUserProfilePhotos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
            }),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Sequential number of the first photo to be returned. By default, all photos are returned.',
            }),
          ),
          user_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the target user',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: UserProfilePhotosSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
