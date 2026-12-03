import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  TftLeagueV1LeagueEntryDTOSchema,
  TftLeagueV1LeagueListDTOSchema,
  TftLeagueV1TopRatedLadderEntryDtoSchema,
  TftMatchV1MatchDtoSchema,
  TftStatusV1PlatformDataDtoSchema,
  TftSummonerV1SummonerDTOSchema,
} from '../components'

export const getTftLeagueV1ByPuuidPuuid = os
  .route({
    method: 'GET',
    path: '/tft/league/v1/by-puuid/{puuid}',
    tags: ['tft-league-v1'],
    summary: 'Get league entries in all queues for a given puuid',
    description: 'Get league entries in all queues for a given puuid',
    successDescription: 'Success',
  })
  .input(v.object({ puuid: v.string() }))
  .output(v.array(TftLeagueV1LeagueEntryDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTftLeagueV1Challenger = os
  .route({
    method: 'GET',
    path: '/tft/league/v1/challenger',
    tags: ['tft-league-v1'],
    summary: 'Get the challenger league.',
    description: 'Get the challenger league.',
    successDescription: 'Success',
  })
  .input(v.object({ queue: v.optional(v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])) }))
  .output(TftLeagueV1LeagueListDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTftLeagueV1EntriesTierDivision = os
  .route({
    method: 'GET',
    path: '/tft/league/v1/entries/{tier}/{division}',
    tags: ['tft-league-v1'],
    summary: 'Get all the league entries.',
    description: 'Get all the league entries.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      tier: v.picklist(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
      division: v.picklist(['I', 'II', 'III', 'IV']),
      queue: v.optional(v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(TftLeagueV1LeagueEntryDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTftLeagueV1Grandmaster = os
  .route({
    method: 'GET',
    path: '/tft/league/v1/grandmaster',
    tags: ['tft-league-v1'],
    summary: 'Get the grandmaster league.',
    description: 'Get the grandmaster league.',
    successDescription: 'Success',
  })
  .input(v.object({ queue: v.optional(v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])) }))
  .output(TftLeagueV1LeagueListDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTftLeagueV1Master = os
  .route({
    method: 'GET',
    path: '/tft/league/v1/master',
    tags: ['tft-league-v1'],
    summary: 'Get the master league.',
    description: 'Get the master league.',
    successDescription: 'Success',
  })
  .input(v.object({ queue: v.optional(v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])) }))
  .output(TftLeagueV1LeagueListDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTftLeagueV1RatedLaddersQueueTop = os
  .route({
    method: 'GET',
    path: '/tft/league/v1/rated-ladders/{queue}/top',
    tags: ['tft-league-v1'],
    summary: 'Get the top rated ladder for given queue',
    description: 'Get the top rated ladder for given queue',
    successDescription: 'Success',
  })
  .input(v.object({ queue: v.literal('RANKED_TFT_TURBO') }))
  .output(v.array(TftLeagueV1TopRatedLadderEntryDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTftMatchV1MatchesByPuuidPuuidIds = os
  .route({
    method: 'GET',
    path: '/tft/match/v1/matches/by-puuid/{puuid}/ids',
    tags: ['tft-match-v1'],
    summary: 'Get a list of match ids by PUUID',
    description: 'Get a list of match ids by PUUID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      puuid: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      endTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTftMatchV1MatchesMatchId = os
  .route({
    method: 'GET',
    path: '/tft/match/v1/matches/{matchId}',
    tags: ['tft-match-v1'],
    summary: 'Get a match by match id',
    description: 'Get a match by match id',
    successDescription: 'Success',
  })
  .input(v.object({ matchId: v.string() }))
  .output(TftMatchV1MatchDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTftStatusV1PlatformData = os
  .route({
    method: 'GET',
    path: '/tft/status/v1/platform-data',
    tags: ['tft-status-v1'],
    summary: 'Get Teamfight Tactics status for the given platform.',
    description: 'Get Teamfight Tactics status for the given platform.',
    successDescription: 'Success',
  })
  .output(TftStatusV1PlatformDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTftSummonerV1SummonersByPuuidEncryptedPUUID = os
  .route({
    method: 'GET',
    path: '/tft/summoner/v1/summoners/by-puuid/{encryptedPUUID}',
    tags: ['tft-summoner-v1'],
    summary: 'Get a summoner by PUUID.',
    description: 'Get a summoner by PUUID.',
    successDescription: 'Success',
  })
  .input(v.object({ encryptedPUUID: v.string() }))
  .output(TftSummonerV1SummonerDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTftSummonerV1SummonersMe = os
  .route({
    method: 'GET',
    path: '/tft/summoner/v1/summoners/me',
    tags: ['tft-summoner-v1'],
    summary: 'Get a summoner by access token.',
    description: 'Get a summoner by access token.',
    successDescription: 'Success',
  })
  .output(TftSummonerV1SummonerDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
