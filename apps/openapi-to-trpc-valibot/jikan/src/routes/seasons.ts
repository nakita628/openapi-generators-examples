import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AnimeSearchSchema, SeasonsSchema } from '../components'

const t = initTRPC.create()

export const seasonsRouter = t.router({
  getSeasonsNow: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.picklist(['tv', 'movie', 'ova', 'special', 'ona', 'music']),
          sfw: v.boolean(),
          unapproved: v.boolean(),
          continuing: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeasonsYearSeason: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer()),
        season: v.string(),
        filter: v.optional(v.picklist(['tv', 'movie', 'ova', 'special', 'ona', 'music'])),
        sfw: v.optional(v.boolean()),
        unapproved: v.optional(v.boolean()),
        continuing: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeasons: t.procedure.output(SeasonsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSeasonsUpcoming: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.picklist(['tv', 'movie', 'ova', 'special', 'ona', 'music']),
          sfw: v.boolean(),
          unapproved: v.boolean(),
          continuing: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
