import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FireteamFireteamResponseSchema,
  SearchResultOfFireteamResponseSchema,
  SearchResultOfFireteamSummarySchema,
} from '../components'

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
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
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
    .output(
      z.object({
        Response: SearchResultOfFireteamSummarySchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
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
    .output(
      z.object({
        Response: SearchResultOfFireteamSummarySchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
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
    .output(
      z.object({
        Response: SearchResultOfFireteamResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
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
    .output(
      z.object({
        Response: FireteamFireteamResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
