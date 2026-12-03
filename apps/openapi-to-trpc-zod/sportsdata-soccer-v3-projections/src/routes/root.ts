import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DfsSlateSchema, PlayerGameProjectionSchema, PlayerSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatDfsSlatesByDateDate: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']), date: z.string() }))
    .output(z.array(DfsSlateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuredPlayersCompetition: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
    .output(z.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByCompetitionCompetitionDate: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        competition: z.string(),
        date: z.string(),
      }),
    )
    .output(z.array(PlayerGameProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByDateDate: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(PlayerGameProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        date: z.string(),
        playerid: z.string(),
      }),
    )
    .output(z.array(PlayerGameProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingDfsSlatesByCompetitionCompetitionId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']), competitionId: z.string() }))
    .output(z.array(DfsSlateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
