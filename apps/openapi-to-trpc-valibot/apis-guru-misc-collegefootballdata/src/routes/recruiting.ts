import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PositionGroupRecruitingRatingSchema,
  RecruitSchema,
  TeamRecruitingRankSchema,
} from '../components'

const t = initTRPC.create()

export const recruitingRouter = t.router({
  getRecruitingGroups: t.procedure
    .input(
      v.partial(
        v.object({
          startYear: v.pipe(v.number(), v.integer(), v.minValue(2000)),
          endYear: v.pipe(v.number(), v.integer(), v.minValue(2000)),
          team: v.string(),
          conference: v.string(),
        }),
      ),
    )
    .output(v.array(PositionGroupRecruitingRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecruitingPlayers: t.procedure
    .input(
      v.object({
        year: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2000))),
        classification: v.optional(v.string(), 'HighSchool'),
        position: v.optional(v.string()),
        state: v.optional(v.string()),
        team: v.optional(v.string()),
      }),
    )
    .output(v.array(RecruitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecruitingTeams: t.procedure
    .input(
      v.partial(
        v.object({ year: v.pipe(v.number(), v.integer(), v.minValue(2000)), team: v.string() }),
      ),
    )
    .output(v.array(TeamRecruitingRankSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
