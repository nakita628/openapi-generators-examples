import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TeamSchema, TeamSimpleSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsPageNum: t.procedure
    .input(v.object({ page_num: v.pipe(v.number(), v.integer()) }))
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsPageNumKeys: t.procedure
    .input(v.object({ page_num: v.pipe(v.number(), v.integer()) }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsPageNumSimple: t.procedure
    .input(v.object({ page_num: v.pipe(v.number(), v.integer()) }))
    .output(v.array(TeamSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsYearPageNum: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer()),
        page_num: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsYearPageNumKeys: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer()),
        page_num: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.pipe(v.array(v.string()), v.description('Array of Team Keys')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsYearPageNumSimple: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer()),
        page_num: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(TeamSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
