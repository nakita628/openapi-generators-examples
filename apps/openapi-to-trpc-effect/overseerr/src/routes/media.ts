import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MediaInfoSchema, PageInfoSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [20] }),
          ),
          skip: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0] }),
          ),
          filter: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'all',
                'available',
                'partial',
                'allavailable',
                'processing',
                'pending',
                'deleted',
              ]),
            ),
          ),
          sort: Schema.Literals(['added', 'modified', 'mediaAdded']).pipe(
            Schema.withDecodingDefault(Effect.succeed('added')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageInfo: Schema.optionalKey(PageInfoSchema),
          results: Schema.optionalKey(Schema.Array(MediaInfoSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaMediaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaMediaIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaId: Schema.String,
          status: Schema.Literals([
            'available',
            'partial',
            'processing',
            'pending',
            'unknown',
            'deleted',
          ]),
          is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaMediaIdWatchData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              playCount7Days: Schema.optionalKey(Schema.Number),
              playCount30Days: Schema.optionalKey(Schema.Number),
              playCount: Schema.optionalKey(Schema.Number),
              users: Schema.optionalKey(Schema.Array(UserSchema)),
            }),
          ),
          data4k: Schema.optionalKey(
            Schema.Struct({
              playCount7Days: Schema.optionalKey(Schema.Number),
              playCount30Days: Schema.optionalKey(Schema.Number),
              playCount: Schema.optionalKey(Schema.Number),
              users: Schema.optionalKey(Schema.Array(UserSchema)),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
