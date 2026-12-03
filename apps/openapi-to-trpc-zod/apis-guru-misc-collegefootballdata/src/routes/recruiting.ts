import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PositionGroupRecruitingRatingSchema,
  RecruitSchema,
  TeamRecruitingRankSchema,
} from '../components'

const t = initTRPC.create()

export const recruitingRouter = t.router({
  getRecruitingGroups: t.procedure
    .input(
      z.object({
        startYear: z.int().min(2000).exactOptional(),
        endYear: z.int().min(2000).exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(PositionGroupRecruitingRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecruitingPlayers: t.procedure
    .input(
      z.object({
        year: z.int().min(2000).exactOptional(),
        classification: z.string().default('HighSchool').exactOptional(),
        position: z.string().exactOptional(),
        state: z.string().exactOptional(),
        team: z.string().exactOptional(),
      }),
    )
    .output(z.array(RecruitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecruitingTeams: t.procedure
    .input(z.object({ year: z.int().min(2000).exactOptional(), team: z.string().exactOptional() }))
    .output(z.array(TeamRecruitingRankSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
