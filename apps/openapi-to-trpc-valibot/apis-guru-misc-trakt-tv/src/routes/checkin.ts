import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const checkinRouter = t.router({
  postCheckin: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            app_date: v.string(),
            app_version: v.string(),
            message: v.string(),
            movie: v.partial(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
            sharing: v.partial(v.object({ tumblr: v.boolean(), twitter: v.boolean() })),
          }),
        ),
        v.metadata({
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              message: 'Guardians of the Galaxy FTW!',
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
              sharing: { tumblr: false, twitter: true },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCheckin: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
