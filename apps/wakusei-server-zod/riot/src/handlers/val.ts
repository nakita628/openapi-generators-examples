import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ValConsoleMatchV1MatchDtoSchema,
  ValConsoleMatchV1MatchlistDtoSchema,
  ValConsoleMatchV1RecentMatchesDtoSchema,
  ValConsoleRankedV1LeaderboardDtoSchema,
  ValContentV1ContentDtoSchema,
  ValMatchV1MatchDtoSchema,
  ValMatchV1MatchlistDtoSchema,
  ValMatchV1RecentMatchesDtoSchema,
  ValRankedV1LeaderboardDtoSchema,
  ValStatusV1PlatformDataDtoSchema,
} from '../components'

export const getValMatchConsoleV1MatchesMatchId = os
  .route({
    method: 'GET',
    path: '/val/match/console/v1/matches/{matchId}',
    tags: ['val-console-match-v1'],
    summary: 'Get match by id',
    description: 'Get match by id',
    successDescription: 'Success',
  })
  .input(z.object({ matchId: z.string() }))
  .output(ValConsoleMatchV1MatchDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getValMatchConsoleV1MatchlistsByPuuidPuuid = os
  .route({
    method: 'GET',
    path: '/val/match/console/v1/matchlists/by-puuid/{puuid}',
    tags: ['val-console-match-v1'],
    summary: 'Get matchlist for games played by puuid and platform type',
    description: 'Get matchlist for games played by puuid and platform type',
    successDescription: 'Success',
  })
  .input(z.object({ puuid: z.string(), platformType: z.enum(['playstation', 'xbox']) }))
  .output(ValConsoleMatchV1MatchlistDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getValMatchConsoleV1RecentMatchesByQueueQueue = os
  .route({
    method: 'GET',
    path: '/val/match/console/v1/recent-matches/by-queue/{queue}',
    tags: ['val-console-match-v1'],
    summary: 'Get recent matches',
    description:
      'Get recent matches\n## Implementation Notes\nReturns a list of match ids that have completed in the last 10 minutes for live regions and 12 hours for the esports routing value. NA/LATAM/BR share a match history deployment. As such, recent matches will return a combined list of matches from those three regions. Requests are load balanced so you may see some inconsistencies as matches are added/removed from the list.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      queue: z.enum([
        'console_unrated',
        'console_swiftplay',
        'console_hurm',
        'console_deathmatch',
        'console_competitive',
        'console_skirmish2v2',
        'console_skirmishascension1v1',
        'console_skirmishascension2v2',
        'console_abilitydraftarena',
      ]),
    }),
  )
  .output(ValConsoleMatchV1RecentMatchesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getValConsoleRankedV1LeaderboardsByActActId = os
  .route({
    method: 'GET',
    path: '/val/console/ranked/v1/leaderboards/by-act/{actId}',
    tags: ['val-console-ranked-v1'],
    summary: 'Get leaderboard for the competitive queue',
    description: 'Get leaderboard for the competitive queue',
    successDescription: 'Success',
  })
  .input(
    z.object({
      actId: z.string(),
      platformType: z.enum(['playstation', 'xbox']),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(ValConsoleRankedV1LeaderboardDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getValContentV1Contents = os
  .route({
    method: 'GET',
    path: '/val/content/v1/contents',
    tags: ['val-content-v1'],
    summary: 'Get content optionally filtered by locale',
    description: 'Get content optionally filtered by locale',
    successDescription: 'Success',
  })
  .input(z.object({ locale: z.string().exactOptional() }))
  .output(ValContentV1ContentDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getValMatchV1MatchesMatchId = os
  .route({
    method: 'GET',
    path: '/val/match/v1/matches/{matchId}',
    tags: ['val-match-v1'],
    summary: 'Get match by id',
    description: 'Get match by id',
    successDescription: 'Success',
  })
  .input(z.object({ matchId: z.string() }))
  .output(ValMatchV1MatchDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getValMatchV1MatchlistsByPuuidPuuid = os
  .route({
    method: 'GET',
    path: '/val/match/v1/matchlists/by-puuid/{puuid}',
    tags: ['val-match-v1'],
    summary: 'Get matchlist for games played by puuid',
    description: 'Get matchlist for games played by puuid',
    successDescription: 'Success',
  })
  .input(z.object({ puuid: z.string() }))
  .output(ValMatchV1MatchlistDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getValMatchV1RecentMatchesByQueueQueue = os
  .route({
    method: 'GET',
    path: '/val/match/v1/recent-matches/by-queue/{queue}',
    tags: ['val-match-v1'],
    summary: 'Get recent matches',
    description:
      'Get recent matches\n## Implementation Notes\nReturns a list of match ids that have completed in the last 10 minutes for live regions and 12 hours for the esports routing value. NA/LATAM/BR share a match history deployment. As such, recent matches will return a combined list of matches from those three regions. Requests are load balanced so you may see some inconsistencies as matches are added/removed from the list.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      queue: z.enum([
        'competitive',
        'unrated',
        'spikerush',
        'tournamentmode',
        'deathmatch',
        'onefa',
        'ggteam',
        'hurm',
        'swiftplay',
        'skirmish2v2',
        'skirmishascension1v1',
        'skirmishascension2v2',
        'test',
        'abilitydraftarena',
      ]),
    }),
  )
  .output(ValMatchV1RecentMatchesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getValRankedV1LeaderboardsByActActId = os
  .route({
    method: 'GET',
    path: '/val/ranked/v1/leaderboards/by-act/{actId}',
    tags: ['val-ranked-v1'],
    summary: 'Get leaderboard for the competitive queue',
    description: 'Get leaderboard for the competitive queue',
    successDescription: 'Success',
  })
  .input(
    z.object({
      actId: z.string(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(ValRankedV1LeaderboardDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getValStatusV1PlatformData = os
  .route({
    method: 'GET',
    path: '/val/status/v1/platform-data',
    tags: ['val-status-v1'],
    summary: 'Get VALORANT status for the given platform.',
    description: 'Get VALORANT status for the given platform.',
    successDescription: 'Success',
  })
  .output(ValStatusV1PlatformDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
