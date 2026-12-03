import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.array(
        v.partial(
          v.object({
            episode_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The TVmaze episode ID'),
            ),
            marked_at: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              ),
            ),
            type: MarkTypeSchema,
          }),
        ),
      ),
    )
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScrobbleEpisodesEpisodeId: t.procedure
    .input(
      v.object({
        episode_id: v.pipe(v.number(), v.integer()),
        _embedded: v.optional(v.partial(v.object({ episode: EpisodeSchema }))),
        marked_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            ),
          ),
        ),
        type: v.optional(MarkTypeSchema),
      }),
    )
    .output(MarkedEpisodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrobbleShows: t.procedure
    .input(
      v.object({
        tvmaze_id: v.optional(v.pipe(v.number(), v.integer())),
        thetvdb_id: v.optional(v.pipe(v.number(), v.integer())),
        imdb_id: v.optional(v.pipe(v.number(), v.integer())),
        body: v.array(
          v.partial(
            v.object({
              airdate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The episode airdate'),
              ),
              episode: v.pipe(v.pipe(v.number(), v.integer()), v.description('The episode number')),
              marked_at: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
                ),
              ),
              season: v.pipe(v.pipe(v.number(), v.integer()), v.description('The season number')),
              type: MarkTypeSchema,
            }),
          ),
        ),
      }),
    )
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrobbleShowsShowId: t.procedure
    .input(
      v.object({
        show_id: v.pipe(v.number(), v.integer()),
        embed: v.optional(v.literal('episode')),
      }),
    )
    .output(v.array(MarkedEpisodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
