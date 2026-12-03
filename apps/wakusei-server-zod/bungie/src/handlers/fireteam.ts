import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FireteamFireteamResponseSchema,
  SearchResultOfFireteamResponseSchema,
  SearchResultOfFireteamSummarySchema,
} from '../components'

export const getFireteamClanGroupIdActiveCount = os
  .route({
    method: 'GET',
    path: '/Fireteam/Clan/{groupId}/ActiveCount/',
    tags: ['Fireteam'],
    description:
      'Gets a count of all active non-public fireteams for the specified clan. Maximum value returned is 25.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(z.object({ groupId: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPage =
  os
    .route({
      method: 'GET',
      path: '/Fireteam/Clan/{groupId}/Available/{platform}/{activityType}/{dateRange}/{slotFilter}/{publicOnly}/{page}/',
      tags: ['Fireteam'],
      description:
        "Gets a listing of all of this clan's fireteams that are have available slots. Caller is not checked for join criteria so caching is maximized.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      z.object({
        activityType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateRange: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        groupId: z.coerce.bigint().pipe(z.int64()),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        platform: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        publicOnly: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        slotFilter: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        excludeImmediate: z.stringbool().exactOptional(),
        langFilter: z.string().exactOptional(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPage = os
  .route({
    method: 'GET',
    path: '/Fireteam/Search/Available/{platform}/{activityType}/{dateRange}/{slotFilter}/{page}/',
    tags: ['Fireteam'],
    description:
      'Gets a listing of all public fireteams starting now with open slots. Caller is not checked for join criteria so caching is maximized.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    z.object({
      activityType: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      dateRange: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      platform: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      slotFilter: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      excludeImmediate: z.stringbool().exactOptional(),
      langFilter: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFireteamClanGroupIdMyPlatformIncludeClosedPage = os
  .route({
    method: 'GET',
    path: '/Fireteam/Clan/{groupId}/My/{platform}/{includeClosed}/{page}/',
    tags: ['Fireteam'],
    description:
      'Gets a listing of all fireteams that caller is an applicant, a member, or an alternate of.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      includeClosed: z.stringbool(),
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      platform: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      groupFilter: z.stringbool().exactOptional(),
      langFilter: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFireteamClanGroupIdSummaryFireteamId = os
  .route({
    method: 'GET',
    path: '/Fireteam/Clan/{groupId}/Summary/{fireteamId}/',
    tags: ['Fireteam'],
    description: 'Gets a specific fireteam.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    z.object({
      fireteamId: z.coerce.bigint().pipe(z.int64()),
      groupId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
