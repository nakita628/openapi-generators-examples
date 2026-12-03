import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DfsSlateSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  PlayerSeasonProjectionSchema,
  StartingLineupsSchema,
  TeamDepthChartSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatDepthCharts: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(TeamDepthChartSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(DfsSlateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuredPlayers: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(PlayerGameProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        date: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerGameProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonProjectionStatsSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(PlayerSeasonProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayerid: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerSeasonProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonProjectionStatsByTeamSeasonTeam: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        team: v.string(),
      }),
    )
    .output(v.array(PlayerSeasonProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStartingLineupsByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(StartingLineupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
