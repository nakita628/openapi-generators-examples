import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClockRespSchema, MarketSchema, PublicCalendarRespSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2CalendarMarket: t.procedure
    .input(
      z.object({
        market: MarketSchema,
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        timezone: z.literal('UTC').exactOptional(),
      }),
    )
    .output(PublicCalendarRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Clock: t.procedure
    .input(
      z.object({
        markets: z.string().exactOptional(),
        time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ClockRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsAdminActions: t.procedure
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsFundingStatus: t.procedure
    .input(
      z.object({
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsIpos: t.procedure
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsJournalsStatus: t.procedure
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
        id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsRebalancer: t.procedure
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsSystem: t.procedure
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsTrades: t.procedure
    .input(
      z.object({
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z.ulid().exactOptional(),
        until_id: z.ulid().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
