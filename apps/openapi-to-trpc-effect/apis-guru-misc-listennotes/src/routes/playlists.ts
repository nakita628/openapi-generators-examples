import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PlaylistResponseSchema, PlaylistsResponseSchema } from '../components'

const t = initTRPC.create()

export const playlistsRouter = t.router({
  getPlaylists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.Literals([
            'recent_added_first',
            'oldest_added_first',
            'name_a_to_z',
            'name_z_to_a',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('recent_added_first')))
            .annotate({ jsonSchemaExamples: ['recent_added_first'] }),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.Literals(['episode_list', 'podcast_list'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('episode_list')))
            .annotate({ jsonSchemaExamples: ['episode_list'] }),
          last_timestamp_ms: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          sort: Schema.Literals([
            'recent_added_first',
            'oldest_added_first',
            'recent_published_first',
            'oldest_published_first',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('recent_added_first')))
            .annotate({ jsonSchemaExamples: ['recent_added_first'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
