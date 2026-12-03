import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer()),
          week: v.pipe(v.number(), v.integer()),
          team: v.string(),
          conference: v.string(),
        }),
      ),
    )
    .output(v.array(TeamEloRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatingsSp: t.procedure
    .input(
      v.partial(
        v.object({ year: v.pipe(v.number(), v.integer(), v.minValue(1970)), team: v.string() }),
      ),
    )
    .output(v.array(TeamSPRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatingsSpConferences: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(1970)),
          conference: v.string(),
        }),
      ),
    )
    .output(v.array(ConferenceSPRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatingsSrs: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(1897)),
          team: v.string(),
          conference: v.string(),
        }),
      ),
    )
    .output(v.array(TeamSRSRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
