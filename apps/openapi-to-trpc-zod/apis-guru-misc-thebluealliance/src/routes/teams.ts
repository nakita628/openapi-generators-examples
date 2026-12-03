import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TeamSchema, TeamSimpleSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsPageNum: t.procedure
    .input(z.object({ page_num: z.int() }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsPageNumKeys: t.procedure
    .input(z.object({ page_num: z.int() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsPageNumSimple: t.procedure
    .input(z.object({ page_num: z.int() }))
    .output(z.array(TeamSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsYearPageNum: t.procedure
    .input(z.object({ year: z.int(), page_num: z.int() }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsYearPageNumKeys: t.procedure
    .input(z.object({ year: z.int(), page_num: z.int() }))
    .output(z.array(z.string()).meta({ description: 'Array of Team Keys' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsYearPageNumSimple: t.procedure
    .input(z.object({ year: z.int(), page_num: z.int() }))
    .output(z.array(TeamSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
