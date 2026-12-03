import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.array(
        z.object({
          episode_id: z.int().meta({ description: 'The TVmaze episode ID' }).exactOptional(),
          marked_at: z
            .int()
            .meta({
              description:
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            })
            .exactOptional(),
          type: MarkTypeSchema.exactOptional(),
        }),
      ),
    )
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScrobbleEpisodesEpisodeId: t.procedure
    .input(
      z.object({
        episode_id: z.int(),
        _embedded: z.object({ episode: EpisodeSchema.exactOptional() }).exactOptional(),
        marked_at: z
          .int()
          .meta({
            description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
          })
          .exactOptional(),
        type: MarkTypeSchema.exactOptional(),
      }),
    )
    .output(MarkedEpisodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrobbleShows: t.procedure
    .input(
      z.object({
        tvmaze_id: z.int().exactOptional(),
        thetvdb_id: z.int().exactOptional(),
        imdb_id: z.int().exactOptional(),
        body: z.array(
          z.object({
            airdate: z.iso.date().meta({ description: 'The episode airdate' }).exactOptional(),
            episode: z.int().meta({ description: 'The episode number' }).exactOptional(),
            marked_at: z
              .int()
              .meta({
                description:
                  'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              })
              .exactOptional(),
            season: z.int().meta({ description: 'The season number' }).exactOptional(),
            type: MarkTypeSchema.exactOptional(),
          }),
        ),
      }),
    )
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrobbleShowsShowId: t.procedure
    .input(z.object({ show_id: z.int(), embed: z.literal('episode').exactOptional() }))
    .output(z.array(MarkedEpisodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
