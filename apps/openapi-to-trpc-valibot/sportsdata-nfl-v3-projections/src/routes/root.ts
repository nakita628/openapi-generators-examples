import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DfsSlateSchema,
  DfsSlateWithOwnershipProjectionSchema,
  FantasyDefenseGameProjectionSchema,
  FantasyDefenseSeasonProjectionSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  PlayerSeasonProjectionSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatDfsSlateOwnershipProjectionsBySlateIDSlateId: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), slateId: v.string() }),
    )
    .output(DfsSlateWithOwnershipProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(DfsSlateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByWeekSeasonWeek: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    )
    .output(v.array(DfsSlateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseProjectionsByGameSeasonWeek: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    )
    .output(v.array(FantasyDefenseGameProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseProjectionsBySeasonSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(FantasyDefenseSeasonProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayerid: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerGameProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeam: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        team: v.string(),
      }),
    )
    .output(v.array(PlayerGameProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeek: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    )
    .output(v.array(PlayerGameProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuredPlayers: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayerid: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerGameProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeam: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        team: v.string(),
      }),
    )
    .output(v.array(PlayerGameProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByWeekSeasonWeek: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
      }),
    )
    .output(v.array(PlayerGameProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonProjectionStatsSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(PlayerSeasonProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayerid: t.procedure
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
  getFormatUpcomingDfsSlateOwnershipProjections: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(DfsSlateWithOwnershipProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
