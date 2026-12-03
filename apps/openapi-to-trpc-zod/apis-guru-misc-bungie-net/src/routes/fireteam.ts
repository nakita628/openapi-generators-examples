import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const FireteamRouter = t.router({
  getFireteamClanGroupIdActiveCount: t.procedure
    .input(
      z.object({
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPage: t.procedure
    .input(
      z.object({
        activityType: z.int32(),
        dateRange: z.int(),
        excludeImmediate: z.boolean().exactOptional(),
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        langFilter: z.string().exactOptional(),
        page: z.int32(),
        platform: z.int(),
        publicOnly: z.int(),
        slotFilter: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamClanGroupIdMyPlatformIncludeClosedPage: t.procedure
    .input(
      z.object({
        groupFilter: z.boolean().exactOptional(),
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        includeClosed: z.boolean(),
        langFilter: z.string().exactOptional(),
        page: z.int32(),
        platform: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamClanGroupIdSummaryFireteamId: t.procedure
    .input(
      z.object({
        fireteamId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPage: t.procedure
    .input(
      z.object({
        activityType: z.int32(),
        dateRange: z.int(),
        excludeImmediate: z.boolean().exactOptional(),
        langFilter: z.string().exactOptional(),
        page: z.int32(),
        platform: z.int(),
        slotFilter: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
