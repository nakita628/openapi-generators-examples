import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnimeSearchSchema, SeasonsSchema } from '../components'

const t = initTRPC.create()

export const seasonsRouter = t.router({
  getSeasonsNow: t.procedure
    .input(
      z.object({
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.boolean().exactOptional(),
        unapproved: z.boolean().exactOptional(),
        continuing: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeasonsYearSeason: t.procedure
    .input(
      z.object({
        year: z.int(),
        season: z.string(),
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.boolean().exactOptional(),
        unapproved: z.boolean().exactOptional(),
        continuing: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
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
      z.object({
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.boolean().exactOptional(),
        unapproved: z.boolean().exactOptional(),
        continuing: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
