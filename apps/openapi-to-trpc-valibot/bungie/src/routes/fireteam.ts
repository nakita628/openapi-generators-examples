import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FireteamFireteamResponseSchema,
  SearchResultOfFireteamResponseSchema,
  SearchResultOfFireteamSummarySchema,
} from '../components'

const t = initTRPC.create()

export const FireteamRouter = t.router({
  getFireteamClanGroupIdActiveCount: t.procedure
    .input(
      v.object({
        groupId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPage: t.procedure
    .input(
      v.object({
        activityType: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateRange: v.pipe(v.number(), v.integer()),
        excludeImmediate: v.optional(v.boolean()),
        groupId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        langFilter: v.optional(v.string()),
        page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        platform: v.pipe(v.number(), v.integer()),
        publicOnly: v.pipe(v.number(), v.integer()),
        slotFilter: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: SearchResultOfFireteamSummarySchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPage: t.procedure
    .input(
      v.object({
        activityType: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        dateRange: v.pipe(v.number(), v.integer()),
        excludeImmediate: v.optional(v.boolean()),
        langFilter: v.optional(v.string()),
        page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        platform: v.pipe(v.number(), v.integer()),
        slotFilter: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: SearchResultOfFireteamSummarySchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamClanGroupIdMyPlatformIncludeClosedPage: t.procedure
    .input(
      v.object({
        groupFilter: v.optional(v.boolean()),
        groupId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        includeClosed: v.boolean(),
        langFilter: v.optional(v.string()),
        page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        platform: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: SearchResultOfFireteamResponseSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamClanGroupIdSummaryFireteamId: t.procedure
    .input(
      v.object({
        fireteamId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        groupId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: FireteamFireteamResponseSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
