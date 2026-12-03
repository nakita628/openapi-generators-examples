import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BulkResponseSchema,
  EpisodeSchema,
  MarkTypeSchema,
  MarkedEpisodeSchema,
} from '../components'

const t = initTRPC.create()

export const scrobbleRouter = t.router({
  postScrobbleEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            episode_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The TVmaze episode ID',
              }),
            ),
            marked_at: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              }),
            ),
            type: Schema.optionalKey(MarkTypeSchema),
          }),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScrobbleEpisodesEpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episode_id: Schema.Number.check(Schema.isInt()),
          _embedded: Schema.optionalKey(
            Schema.Struct({ episode: Schema.optionalKey(EpisodeSchema) }),
          ),
          marked_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            }),
          ),
          type: Schema.optionalKey(MarkTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarkedEpisodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrobbleShows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvmaze_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          thetvdb_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          imdb_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          body: Schema.Array(
            Schema.Struct({
              airdate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: 'The episode airdate' }),
              ),
              episode: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'The episode number' }),
              ),
              marked_at: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
                }),
              ),
              season: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'The season number' }),
              ),
              type: Schema.optionalKey(MarkTypeSchema),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrobbleShowsShowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show_id: Schema.Number.check(Schema.isInt()),
          embed: Schema.optionalKey(Schema.Literal('episode')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MarkedEpisodeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
