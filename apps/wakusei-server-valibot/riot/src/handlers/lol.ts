import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChampionMasteryV4ChampionMasteryDtoSchema,
  ChampionV3ChampionInfoSchema,
  ClashV1PlayerDtoSchema,
  ClashV1TeamDtoSchema,
  ClashV1TournamentDtoSchema,
  LeagueExpV4LeagueEntryDTOSchema,
  LeagueV4LeagueEntryDTOSchema,
  LeagueV4LeagueListDTOSchema,
  LolChallengesV1ApexPlayerInfoDtoSchema,
  LolChallengesV1ChallengeConfigInfoDtoSchema,
  LolChallengesV1PlayerInfoDtoSchema,
  LolStatusV4PlatformDataDtoSchema,
  MatchV5MatchDtoSchema,
  MatchV5ReplayDTOSchema,
  MatchV5TimelineDtoSchema,
  SpectatorTftV5CurrentGameInfoSchema,
  SpectatorV5CurrentGameInfoSchema,
  SummonerV4SummonerDTOSchema,
  TournamentStubV5LobbyEventV5DTOWrapperSchema,
  TournamentStubV5ProviderRegistrationParametersV5Schema,
  TournamentStubV5TournamentCodeV5DTOSchema,
  TournamentStubV5TournamentRegistrationParametersV5Schema,
  TournamentV5LobbyEventV5DTOWrapperSchema,
  TournamentV5ProviderRegistrationParametersV5Schema,
  TournamentV5TournamentCodeV5DTOSchema,
  TournamentV5TournamentGamesV5Schema,
  TournamentV5TournamentRegistrationParametersV5Schema,
} from '../components'

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUID = os
  .route({
    method: 'GET',
    path: '/lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}',
    tags: ['champion-mastery-v4'],
    summary: 'Get all champion mastery entries sorted by number of champion points descending.',
    description: 'Get all champion mastery entries sorted by number of champion points descending.',
    successDescription: 'Success',
  })
  .input(v.object({ encryptedPUUID: v.string() }))
  .output(v.array(ChampionMasteryV4ChampionMasteryDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionId = os
  .route({
    method: 'GET',
    path: '/lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}/by-champion/{championId}',
    tags: ['champion-mastery-v4'],
    summary: 'Get a champion mastery by puuid and champion ID.',
    description: 'Get a champion mastery by puuid and champion ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      encryptedPUUID: v.string(),
      championId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ChampionMasteryV4ChampionMasteryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTop = os
  .route({
    method: 'GET',
    path: '/lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}/top',
    tags: ['champion-mastery-v4'],
    summary:
      'Get specified number of top champion mastery entries sorted by number of champion points descending.',
    description:
      'Get specified number of top champion mastery entries sorted by number of champion points descending.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      encryptedPUUID: v.string(),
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
  .output(v.array(ChampionMasteryV4ChampionMasteryDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolChampionMasteryV4ScoresByPuuidEncryptedPUUID = os
  .route({
    method: 'GET',
    path: '/lol/champion-mastery/v4/scores/by-puuid/{encryptedPUUID}',
    tags: ['champion-mastery-v4'],
    summary:
      "Get a player's total champion mastery score, which is the sum of individual champion mastery levels.",
    description:
      "Get a player's total champion mastery score, which is the sum of individual champion mastery levels.",
    successDescription: 'Success',
  })
  .input(v.object({ encryptedPUUID: v.string() }))
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolPlatformV3ChampionRotations = os
  .route({
    method: 'GET',
    path: '/lol/platform/v3/champion-rotations',
    tags: ['champion-v3'],
    summary:
      'Returns champion rotations, including free-to-play and low-level free-to-play rotations (REST)',
    description:
      'Returns champion rotations, including free-to-play and low-level free-to-play rotations (REST)',
    successDescription: 'Success',
  })
  .output(ChampionV3ChampionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolClashV1PlayersByPuuidPuuid = os
  .route({
    method: 'GET',
    path: '/lol/clash/v1/players/by-puuid/{puuid}',
    tags: ['clash-v1'],
    summary: 'Get players by puuid',
    description:
      'Get players by puuid\n## Implementation Notes\nThis endpoint returns a list of active Clash players for a given PUUID. If a summoner registers for multiple tournaments at the same time (e.g., Saturday and Sunday) then both registrations would appear in this list.',
    successDescription: 'Success',
  })
  .input(v.object({ puuid: v.string() }))
  .output(v.array(ClashV1PlayerDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolClashV1TeamsTeamId = os
  .route({
    method: 'GET',
    path: '/lol/clash/v1/teams/{teamId}',
    tags: ['clash-v1'],
    summary: 'Get team by ID.',
    description: 'Get team by ID.',
    successDescription: 'Success',
  })
  .input(v.object({ teamId: v.string() }))
  .output(ClashV1TeamDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolClashV1Tournaments = os
  .route({
    method: 'GET',
    path: '/lol/clash/v1/tournaments',
    tags: ['clash-v1'],
    summary: 'Get all active or upcoming tournaments.',
    description: 'Get all active or upcoming tournaments.',
    successDescription: 'Success',
  })
  .output(v.array(ClashV1TournamentDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolClashV1TournamentsByTeamTeamId = os
  .route({
    method: 'GET',
    path: '/lol/clash/v1/tournaments/by-team/{teamId}',
    tags: ['clash-v1'],
    summary: 'Get tournament by team ID.',
    description: 'Get tournament by team ID.',
    successDescription: 'Success',
  })
  .input(v.object({ teamId: v.string() }))
  .output(ClashV1TournamentDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolClashV1TournamentsTournamentId = os
  .route({
    method: 'GET',
    path: '/lol/clash/v1/tournaments/{tournamentId}',
    tags: ['clash-v1'],
    summary: 'Get tournament by ID.',
    description: 'Get tournament by ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      tournamentId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ClashV1TournamentDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolLeagueExpV4EntriesQueueTierDivision = os
  .route({
    method: 'GET',
    path: '/lol/league-exp/v4/entries/{queue}/{tier}/{division}',
    tags: ['league-exp-v4'],
    summary: 'Get all the league entries.',
    description: 'Get all the league entries.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_TFT', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
      tier: v.picklist([
        'CHALLENGER',
        'GRANDMASTER',
        'MASTER',
        'DIAMOND',
        'EMERALD',
        'PLATINUM',
        'GOLD',
        'SILVER',
        'BRONZE',
        'IRON',
      ]),
      division: v.picklist(['I', 'II', 'III', 'IV']),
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
  .output(v.array(LeagueExpV4LeagueEntryDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolLeagueV4ChallengerleaguesByQueueQueue = os
  .route({
    method: 'GET',
    path: '/lol/league/v4/challengerleagues/by-queue/{queue}',
    tags: ['league-v4'],
    summary: 'Get the challenger league for given queue.',
    description: 'Get the challenger league for given queue.',
    successDescription: 'Success',
  })
  .input(v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
  .output(LeagueV4LeagueListDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolLeagueV4EntriesByPuuidEncryptedPUUID = os
  .route({
    method: 'GET',
    path: '/lol/league/v4/entries/by-puuid/{encryptedPUUID}',
    tags: ['league-v4'],
    summary: 'Get league entries in all queues for a given puuid',
    description: 'Get league entries in all queues for a given puuid',
    successDescription: 'Success',
  })
  .input(v.object({ encryptedPUUID: v.string() }))
  .output(v.array(LeagueV4LeagueEntryDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolLeagueV4EntriesQueueTierDivision = os
  .route({
    method: 'GET',
    path: '/lol/league/v4/entries/{queue}/{tier}/{division}',
    tags: ['league-v4'],
    summary: 'Get all the league entries.',
    description: 'Get all the league entries.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      division: v.picklist(['I', 'II', 'III', 'IV']),
      tier: v.picklist(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
      queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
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
  .output(v.array(LeagueV4LeagueEntryDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolLeagueV4GrandmasterleaguesByQueueQueue = os
  .route({
    method: 'GET',
    path: '/lol/league/v4/grandmasterleagues/by-queue/{queue}',
    tags: ['league-v4'],
    summary: 'Get the grandmaster league of a specific queue.',
    description: 'Get the grandmaster league of a specific queue.',
    successDescription: 'Success',
  })
  .input(v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
  .output(LeagueV4LeagueListDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolLeagueV4MasterleaguesByQueueQueue = os
  .route({
    method: 'GET',
    path: '/lol/league/v4/masterleagues/by-queue/{queue}',
    tags: ['league-v4'],
    summary: 'Get the master league for given queue.',
    description: 'Get the master league for given queue.',
    successDescription: 'Success',
  })
  .input(v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
  .output(LeagueV4LeagueListDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolChallengesV1ChallengesConfig = os
  .route({
    method: 'GET',
    path: '/lol/challenges/v1/challenges/config',
    tags: ['lol-challenges-v1'],
    summary:
      'List of all basic challenge configuration information (includes all translations for names and descriptions)',
    description:
      'List of all basic challenge configuration information (includes all translations for names and descriptions)',
    successDescription: 'Success',
  })
  .output(v.array(LolChallengesV1ChallengeConfigInfoDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolChallengesV1ChallengesPercentiles = os
  .route({
    method: 'GET',
    path: '/lol/challenges/v1/challenges/percentiles',
    tags: ['lol-challenges-v1'],
    summary:
      'Map of level to percentile of players who have achieved it - keys: ChallengeId -> Season -> Level -> percentile of players who achieved it',
    description:
      'Map of level to percentile of players who have achieved it - keys: ChallengeId -> Season -> Level -> percentile of players who achieved it',
    successDescription: 'Success',
  })
  .output(v.record(v.string(), v.record(v.string(), v.number())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolChallengesV1ChallengesChallengeIdConfig = os
  .route({
    method: 'GET',
    path: '/lol/challenges/v1/challenges/{challengeId}/config',
    tags: ['lol-challenges-v1'],
    summary: 'Get challenge configuration (REST)',
    description: 'Get challenge configuration (REST)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      challengeId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(LolChallengesV1ChallengeConfigInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevel = os
  .route({
    method: 'GET',
    path: '/lol/challenges/v1/challenges/{challengeId}/leaderboards/by-level/{level}',
    tags: ['lol-challenges-v1'],
    summary: 'Return top players for each level. Level must be MASTER, GRANDMASTER or CHALLENGER.',
    description:
      'Return top players for each level. Level must be MASTER, GRANDMASTER or CHALLENGER.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      level: v.picklist([
        'NONE',
        'IRON',
        'BRONZE',
        'SILVER',
        'GOLD',
        'PLATINUM',
        'DIAMOND',
        'MASTER',
        'GRANDMASTER',
        'CHALLENGER',
        'HIGHEST_NOT_LEADERBOARD_ONLY',
        'HIGHEST',
        'LOWEST',
      ]),
      challengeId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      limit: v.optional(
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
  .output(v.array(LolChallengesV1ApexPlayerInfoDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolChallengesV1ChallengesChallengeIdPercentiles = os
  .route({
    method: 'GET',
    path: '/lol/challenges/v1/challenges/{challengeId}/percentiles',
    tags: ['lol-challenges-v1'],
    summary: 'Map of level to percentile of players who have achieved it',
    description: 'Map of level to percentile of players who have achieved it',
    successDescription: 'Success',
  })
  .input(
    v.object({
      challengeId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.record(v.string(), v.number()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolChallengesV1PlayerDataPuuid = os
  .route({
    method: 'GET',
    path: '/lol/challenges/v1/player-data/{puuid}',
    tags: ['lol-challenges-v1'],
    summary: 'Returns player information with list of all progressed challenges (REST)',
    description: 'Returns player information with list of all progressed challenges (REST)',
    successDescription: 'Success',
  })
  .input(v.object({ puuid: v.string() }))
  .output(LolChallengesV1PlayerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolRsoMatchV1MatchesIds = os
  .route({
    method: 'GET',
    path: '/lol/rso-match/v1/matches/ids',
    tags: ['lol-rso-match-v1'],
    summary: 'Get a list of match ids by player access token - Includes custom matches',
    description: 'Get a list of match ids by player access token - Includes custom matches',
    successDescription: 'Success',
  })
  .input(
    v.object({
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
      type: v.optional(v.picklist(['ranked', 'normal', 'tourney', 'tutorial'])),
      queue: v.optional(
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
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolRsoMatchV1MatchesMatchId = os
  .route({
    method: 'GET',
    path: '/lol/rso-match/v1/matches/{matchId}',
    tags: ['lol-rso-match-v1'],
    summary: 'Get a match by match id',
    description: 'Get a match by match id',
    successDescription: 'Success',
  })
  .input(v.object({ matchId: v.string() }))
  .output(MatchV5MatchDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolRsoMatchV1MatchesMatchIdTimeline = os
  .route({
    method: 'GET',
    path: '/lol/rso-match/v1/matches/{matchId}/timeline',
    tags: ['lol-rso-match-v1'],
    summary: 'Get a match timeline by match id',
    description: 'Get a match timeline by match id',
    successDescription: 'Success',
  })
  .input(v.object({ matchId: v.string() }))
  .output(MatchV5TimelineDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolStatusV4PlatformData = os
  .route({
    method: 'GET',
    path: '/lol/status/v4/platform-data',
    tags: ['lol-status-v4'],
    summary: 'Get League of Legends status for the given platform.',
    description: 'Get League of Legends status for the given platform.',
    successDescription: 'Success',
  })
  .output(LolStatusV4PlatformDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolMatchV5MatchesByPuuidPuuidIds = os
  .route({
    method: 'GET',
    path: '/lol/match/v5/matches/by-puuid/{puuid}/ids',
    tags: ['match-v5'],
    summary: 'Get a list of match ids by puuid',
    description: 'Get a list of match ids by puuid',
    successDescription: 'Success',
  })
  .input(
    v.object({
      puuid: v.string(),
      startTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      queue: v.optional(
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
      type: v.optional(v.picklist(['ranked', 'normal', 'tourney', 'tutorial'])),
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

export const getLolMatchV5MatchesReplays = os
  .route({
    method: 'GET',
    path: '/lol/match/v5/matches/replays',
    tags: ['match-v5'],
    summary: 'Get player replays by access token',
    description: 'Get player replays by access token',
    successDescription: 'Success',
  })
  .output(MatchV5ReplayDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolMatchV5MatchesMatchId = os
  .route({
    method: 'GET',
    path: '/lol/match/v5/matches/{matchId}',
    tags: ['match-v5'],
    summary: 'Get a match by match id',
    description: 'Get a match by match id',
    successDescription: 'Success',
  })
  .input(v.object({ matchId: v.string() }))
  .output(MatchV5MatchDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolMatchV5MatchesMatchIdTimeline = os
  .route({
    method: 'GET',
    path: '/lol/match/v5/matches/{matchId}/timeline',
    tags: ['match-v5'],
    summary: 'Get a match timeline by match id',
    description: 'Get a match timeline by match id',
    successDescription: 'Success',
  })
  .input(v.object({ matchId: v.string() }))
  .output(MatchV5TimelineDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUID = os
  .route({
    method: 'GET',
    path: '/lol/spectator/tft/v5/active-games/by-puuid/{encryptedPUUID}',
    tags: ['spectator-tft-v5'],
    summary: 'Get current game information for the given puuid.',
    description: 'Get current game information for the given puuid.',
    successDescription: 'Success',
  })
  .input(v.object({ encryptedPUUID: v.string() }))
  .output(SpectatorTftV5CurrentGameInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUID = os
  .route({
    method: 'GET',
    path: '/lol/spectator/v5/active-games/by-summoner/{encryptedPUUID}',
    tags: ['spectator-v5'],
    summary: 'Get current game information for the given puuid.',
    description: 'Get current game information for the given puuid.',
    successDescription: 'Success',
  })
  .input(v.object({ encryptedPUUID: v.string() }))
  .output(SpectatorV5CurrentGameInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolSummonerV4SummonersByPuuidEncryptedPUUID = os
  .route({
    method: 'GET',
    path: '/lol/summoner/v4/summoners/by-puuid/{encryptedPUUID}',
    tags: ['summoner-v4'],
    summary: 'Get a summoner by PUUID.',
    description: 'Get a summoner by PUUID.',
    successDescription: 'Success',
  })
  .input(v.object({ encryptedPUUID: v.string() }))
  .output(SummonerV4SummonerDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolSummonerV4SummonersMe = os
  .route({
    method: 'GET',
    path: '/lol/summoner/v4/summoners/me',
    tags: ['summoner-v4'],
    summary: 'Get a summoner by access token.',
    description: 'Get a summoner by access token.',
    successDescription: 'Success',
  })
  .output(SummonerV4SummonerDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLolTournamentStubV5Codes = os
  .route({
    method: 'POST',
    path: '/lol/tournament-stub/v5/codes',
    tags: ['tournament-stub-v5'],
    summary: 'Create a tournament code for the given tournament - Stub method',
    description: 'Create a tournament code for the given tournament - Stub method',
    successDescription: 'Success',
  })
  .input(
    v.object({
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
      tournamentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      allowedParticipants: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
          ),
        ),
      ),
      teamSize: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(5),
        ),
        v.description('The team size of the game. Valid values are 1-5.'),
      ),
      pickType: v.pipe(
        v.picklist(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT']),
        v.description(
          'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
        ),
      ),
      mapType: v.pipe(
        v.picklist(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC']),
        v.description(
          'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
        ),
      ),
      spectatorType: v.pipe(
        v.picklist(['NONE', 'LOBBYONLY', 'ALL']),
        v.description(
          'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
        ),
      ),
      enoughPlayers: v.pipe(
        v.boolean(),
        v.description('Checks if allowed participants are enough to make full teams.'),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolTournamentStubV5CodesTournamentCode = os
  .route({
    method: 'GET',
    path: '/lol/tournament-stub/v5/codes/{tournamentCode}',
    tags: ['tournament-stub-v5'],
    summary:
      'Returns the tournament code DTO associated with a tournament code string - Stub Method',
    description:
      'Returns the tournament code DTO associated with a tournament code string - Stub Method',
    successDescription: 'Success',
  })
  .input(v.object({ tournamentCode: v.string() }))
  .output(TournamentStubV5TournamentCodeV5DTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolTournamentStubV5LobbyEventsByCodeTournamentCode = os
  .route({
    method: 'GET',
    path: '/lol/tournament-stub/v5/lobby-events/by-code/{tournamentCode}',
    tags: ['tournament-stub-v5'],
    summary: 'Gets a list of lobby events by tournament code - Stub method',
    description: 'Gets a list of lobby events by tournament code - Stub method',
    successDescription: 'Success',
  })
  .input(v.object({ tournamentCode: v.string() }))
  .output(TournamentStubV5LobbyEventV5DTOWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLolTournamentStubV5Providers = os
  .route({
    method: 'POST',
    path: '/lol/tournament-stub/v5/providers',
    tags: ['tournament-stub-v5'],
    summary: 'Creates a tournament provider and returns its ID - Stub method',
    description:
      'Creates a tournament provider and returns its ID - Stub method\n## Implementation Notes\nProviders will need to call this endpoint first to register their callback URL and their API key with the tournament system before any other tournament provider endpoints will work.',
    successDescription: 'Success',
  })
  .input(TournamentStubV5ProviderRegistrationParametersV5Schema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLolTournamentStubV5Tournaments = os
  .route({
    method: 'POST',
    path: '/lol/tournament-stub/v5/tournaments',
    tags: ['tournament-stub-v5'],
    summary: 'Creates a tournament and returns its ID - Stub method',
    description: 'Creates a tournament and returns its ID - Stub method',
    successDescription: 'Success',
  })
  .input(TournamentStubV5TournamentRegistrationParametersV5Schema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLolTournamentV5Codes = os
  .route({
    method: 'POST',
    path: '/lol/tournament/v5/codes',
    tags: ['tournament-v5'],
    summary: 'Create a tournament code for the given tournament.',
    description: 'Create a tournament code for the given tournament.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      tournamentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
      allowedParticipants: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
          ),
        ),
      ),
      teamSize: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(5),
        ),
        v.description('The team size of the game. Valid values are 1-5.'),
      ),
      pickType: v.pipe(
        v.picklist(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT']),
        v.description(
          'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
        ),
      ),
      mapType: v.pipe(
        v.picklist(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC']),
        v.description(
          'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
        ),
      ),
      spectatorType: v.pipe(
        v.picklist(['NONE', 'LOBBYONLY', 'ALL']),
        v.description(
          'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
        ),
      ),
      enoughPlayers: v.pipe(
        v.boolean(),
        v.description('Checks if allowed participants are enough to make full teams.'),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolTournamentV5CodesTournamentCode = os
  .route({
    method: 'GET',
    path: '/lol/tournament/v5/codes/{tournamentCode}',
    tags: ['tournament-v5'],
    summary: 'Returns the tournament code DTO associated with a tournament code string.',
    description: 'Returns the tournament code DTO associated with a tournament code string.',
    successDescription: 'Success',
  })
  .input(v.object({ tournamentCode: v.string() }))
  .output(TournamentV5TournamentCodeV5DTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLolTournamentV5CodesTournamentCode = os
  .route({
    method: 'PUT',
    path: '/lol/tournament/v5/codes/{tournamentCode}',
    tags: ['tournament-v5'],
    summary: 'Update the pick type, map, spectator type, or allowed puuids for a code.',
    description: 'Update the pick type, map, spectator type, or allowed puuids for a code.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      tournamentCode: v.string(),
      allowedParticipants: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
          ),
        ),
      ),
      pickType: v.pipe(
        v.picklist(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT']),
        v.description(
          'The pick type\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
        ),
      ),
      mapType: v.pipe(
        v.picklist(['SUMMONERS_RIFT', 'HOWLING_ABYSS']),
        v.description('The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)'),
      ),
      spectatorType: v.pipe(
        v.picklist(['NONE', 'LOBBYONLY', 'ALL']),
        v.description('The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolTournamentV5GamesByCodeTournamentCode = os
  .route({
    method: 'GET',
    path: '/lol/tournament/v5/games/by-code/{tournamentCode}',
    tags: ['tournament-v5'],
    summary: 'Get games details',
    description:
      "Get games details\n## Implementation Notes\nAdditional endpoint to get tournament games. From this endpoint, you are able to get participants PUUID (the callback doesn't contain this info).\n\nYou can also use it to check if the game was recorded and validate callbacks. If the endpoint returns the game, it means a callback was attempted.\n\nThis will only work for tournament codes created after November 10, 2023.",
    successDescription: 'Success',
  })
  .input(v.object({ tournamentCode: v.string() }))
  .output(v.array(TournamentV5TournamentGamesV5Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLolTournamentV5LobbyEventsByCodeTournamentCode = os
  .route({
    method: 'GET',
    path: '/lol/tournament/v5/lobby-events/by-code/{tournamentCode}',
    tags: ['tournament-v5'],
    summary: 'Gets a list of lobby events by tournament code.',
    description: 'Gets a list of lobby events by tournament code.',
    successDescription: 'Success',
  })
  .input(v.object({ tournamentCode: v.string() }))
  .output(TournamentV5LobbyEventV5DTOWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLolTournamentV5Providers = os
  .route({
    method: 'POST',
    path: '/lol/tournament/v5/providers',
    tags: ['tournament-v5'],
    summary: 'Creates a tournament provider and returns its ID.',
    description:
      'Creates a tournament provider and returns its ID.\n## Implementation Notes\nProviders will need to call this endpoint first to register their callback URL and their API key with the tournament system before any other tournament provider endpoints will work.',
    successDescription: 'Success',
  })
  .input(TournamentV5ProviderRegistrationParametersV5Schema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLolTournamentV5Tournaments = os
  .route({
    method: 'POST',
    path: '/lol/tournament/v5/tournaments',
    tags: ['tournament-v5'],
    summary: 'Creates a tournament and returns its ID.',
    description: 'Creates a tournament and returns its ID.',
    successDescription: 'Success',
  })
  .input(TournamentV5TournamentRegistrationParametersV5Schema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
