import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConferenceSPRatingSchema,
  TeamEloRatingSchema,
  TeamSPRatingSchema,
  TeamSRSRatingSchema,
} from '../components'

const t = initTRPC.create()

export const ratingsRouter = t.router({
  getRatingsElo: t.procedure
    .input(
      z.object({
        year: z.int().exactOptional(),
        week: z.int().exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(TeamEloRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatingsSp: t.procedure
    .input(z.object({ year: z.int().min(1970).exactOptional(), team: z.string().exactOptional() }))
    .output(z.array(TeamSPRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatingsSpConferences: t.procedure
    .input(
      z.object({ year: z.int().min(1970).exactOptional(), conference: z.string().exactOptional() }),
    )
    .output(z.array(ConferenceSPRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatingsSrs: t.procedure
    .input(
      z.object({
        year: z.int().min(1897).exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(TeamSRSRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
