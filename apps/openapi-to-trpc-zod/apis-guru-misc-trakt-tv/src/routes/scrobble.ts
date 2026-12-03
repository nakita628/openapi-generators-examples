import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const scrobbleRouter = t.router({
  postScrobblePause: t.procedure
    .input(
      z
        .object({
          app_date: z.string().exactOptional(),
          app_version: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          progress: z.number().exactOptional(),
        })
        .meta({
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              progress: 75,
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrobbleStart: t.procedure
    .input(
      z
        .object({
          app_date: z.string().exactOptional(),
          app_version: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          progress: z.number().exactOptional(),
        })
        .meta({
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              progress: 1.25,
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrobbleStop: t.procedure
    .input(
      z
        .object({
          app_date: z.string().exactOptional(),
          app_version: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          progress: z.number().exactOptional(),
        })
        .meta({
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              progress: 99.9,
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
