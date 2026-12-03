import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ puuid: z.string() }))
  .output(z.array(TftLeagueV1LeagueEntryDTOSchema))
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
  .input(z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }))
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
    z.object({
      tier: z.enum(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
      division: z.enum(['I', 'II', 'III', 'IV']),
      queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TftLeagueV1LeagueEntryDTOSchema))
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
  .input(z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }))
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
  .input(z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }))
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
  .input(z.object({ queue: z.literal('RANKED_TFT_TURBO') }))
  .output(z.array(TftLeagueV1TopRatedLadderEntryDtoSchema))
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
    z.object({
      puuid: z.string(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()))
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
  .input(z.object({ matchId: z.string() }))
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
  .input(z.object({ encryptedPUUID: z.string() }))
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
