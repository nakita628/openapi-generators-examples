import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountV1AccountDtoSchema,
  AccountV1AccountRegionDTOSchema,
  AccountV1ActiveShardDtoSchema,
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
  LorDeckV1DeckDtoSchema,
  LorDeckV1NewDeckDtoSchema,
  LorInventoryV1CardDtoSchema,
  LorMatchV1MatchDtoSchema,
  LorRankedV1LeaderboardDtoSchema,
  LorStatusV1PlatformDataDtoSchema,
  MatchV5MatchDtoSchema,
  MatchV5ReplayDTOSchema,
  MatchV5TimelineDtoSchema,
  RiftboundContentV1RiftboundContentDTOSchema,
  SpectatorTftV5CurrentGameInfoSchema,
  SpectatorV5CurrentGameInfoSchema,
  SummonerV4SummonerDTOSchema,
  TftLeagueV1LeagueEntryDTOSchema,
  TftLeagueV1LeagueListDTOSchema,
  TftLeagueV1TopRatedLadderEntryDtoSchema,
  TftMatchV1MatchDtoSchema,
  TftStatusV1PlatformDataDtoSchema,
  TftSummonerV1SummonerDTOSchema,
  TournamentStubV5LobbyEventV5DTOWrapperSchema,
  TournamentStubV5ProviderRegistrationParametersV5Schema,
  TournamentStubV5TournamentCodeV5DTOSchema,
  TournamentStubV5TournamentRegistrationParametersV5Schema,
  TournamentV5LobbyEventV5DTOWrapperSchema,
  TournamentV5ProviderRegistrationParametersV5Schema,
  TournamentV5TournamentCodeV5DTOSchema,
  TournamentV5TournamentGamesV5Schema,
  TournamentV5TournamentRegistrationParametersV5Schema,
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
} from './components'

export const contract = {
  getRiotAccountV1AccountsByPuuidPuuid: oc
    .route({
      method: 'GET',
      path: '/riot/account/v1/accounts/by-puuid/{puuid}',
      tags: ['account-v1'],
      summary: 'Get account by puuid',
      description: 'Get account by puuid',
      successDescription: 'Success',
    })
    .input(z.object({ puuid: z.string() }))
    .output(AccountV1AccountDtoSchema),
  getRiotAccountV1AccountsByRiotIdGameNameTagLine: oc
    .route({
      method: 'GET',
      path: '/riot/account/v1/accounts/by-riot-id/{gameName}/{tagLine}',
      tags: ['account-v1'],
      summary: 'Get account by riot id',
      description: 'Get account by riot id',
      successDescription: 'Success',
    })
    .input(z.object({ tagLine: z.string(), gameName: z.string() }))
    .output(AccountV1AccountDtoSchema),
  getRiotAccountV1AccountsMe: oc
    .route({
      method: 'GET',
      path: '/riot/account/v1/accounts/me',
      tags: ['account-v1'],
      summary: 'Get account by access token',
      description: 'Get account by access token',
      successDescription: 'Success',
    })
    .output(AccountV1AccountDtoSchema),
  getRiotAccountV1ActiveShardsByGameGameByPuuidPuuid: oc
    .route({
      method: 'GET',
      path: '/riot/account/v1/active-shards/by-game/{game}/by-puuid/{puuid}',
      tags: ['account-v1'],
      summary: 'Get active shard for a player',
      description: 'Get active shard for a player',
      successDescription: 'Success',
    })
    .input(z.object({ game: z.enum(['val', 'lor', '2xko']), puuid: z.string() }))
    .output(AccountV1ActiveShardDtoSchema),
  getRiotAccountV1RegionByGameGameByPuuidPuuid: oc
    .route({
      method: 'GET',
      path: '/riot/account/v1/region/by-game/{game}/by-puuid/{puuid}',
      tags: ['account-v1'],
      summary: 'Get active region (lol and tft)',
      description: 'Get active region (lol and tft)',
      successDescription: 'Success',
    })
    .input(z.object({ puuid: z.string(), game: z.enum(['lol', 'tft']) }))
    .output(AccountV1AccountRegionDTOSchema),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUID: oc
    .route({
      method: 'GET',
      path: '/lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}',
      tags: ['champion-mastery-v4'],
      summary: 'Get all champion mastery entries sorted by number of champion points descending.',
      description:
        'Get all champion mastery entries sorted by number of champion points descending.',
      successDescription: 'Success',
    })
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(z.array(ChampionMasteryV4ChampionMasteryDtoSchema)),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionId: oc
    .route({
      method: 'GET',
      path: '/lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}/by-champion/{championId}',
      tags: ['champion-mastery-v4'],
      summary: 'Get a champion mastery by puuid and champion ID.',
      description: 'Get a champion mastery by puuid and champion ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        encryptedPUUID: z.string(),
        championId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ChampionMasteryV4ChampionMasteryDtoSchema),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTop: oc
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
      z.object({
        encryptedPUUID: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ChampionMasteryV4ChampionMasteryDtoSchema)),
  getLolChampionMasteryV4ScoresByPuuidEncryptedPUUID: oc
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
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(z.int32()),
  getLolPlatformV3ChampionRotations: oc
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
    .output(ChampionV3ChampionInfoSchema),
  getLolClashV1PlayersByPuuidPuuid: oc
    .route({
      method: 'GET',
      path: '/lol/clash/v1/players/by-puuid/{puuid}',
      tags: ['clash-v1'],
      summary: 'Get players by puuid',
      description:
        'Get players by puuid\n## Implementation Notes\nThis endpoint returns a list of active Clash players for a given PUUID. If a summoner registers for multiple tournaments at the same time (e.g., Saturday and Sunday) then both registrations would appear in this list.',
      successDescription: 'Success',
    })
    .input(z.object({ puuid: z.string() }))
    .output(z.array(ClashV1PlayerDtoSchema)),
  getLolClashV1TeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/lol/clash/v1/teams/{teamId}',
      tags: ['clash-v1'],
      summary: 'Get team by ID.',
      description: 'Get team by ID.',
      successDescription: 'Success',
    })
    .input(z.object({ teamId: z.string() }))
    .output(ClashV1TeamDtoSchema),
  getLolClashV1Tournaments: oc
    .route({
      method: 'GET',
      path: '/lol/clash/v1/tournaments',
      tags: ['clash-v1'],
      summary: 'Get all active or upcoming tournaments.',
      description: 'Get all active or upcoming tournaments.',
      successDescription: 'Success',
    })
    .output(z.array(ClashV1TournamentDtoSchema)),
  getLolClashV1TournamentsByTeamTeamId: oc
    .route({
      method: 'GET',
      path: '/lol/clash/v1/tournaments/by-team/{teamId}',
      tags: ['clash-v1'],
      summary: 'Get tournament by team ID.',
      description: 'Get tournament by team ID.',
      successDescription: 'Success',
    })
    .input(z.object({ teamId: z.string() }))
    .output(ClashV1TournamentDtoSchema),
  getLolClashV1TournamentsTournamentId: oc
    .route({
      method: 'GET',
      path: '/lol/clash/v1/tournaments/{tournamentId}',
      tags: ['clash-v1'],
      summary: 'Get tournament by ID.',
      description: 'Get tournament by ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        tournamentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ClashV1TournamentDtoSchema),
  getLolLeagueExpV4EntriesQueueTierDivision: oc
    .route({
      method: 'GET',
      path: '/lol/league-exp/v4/entries/{queue}/{tier}/{division}',
      tags: ['league-exp-v4'],
      summary: 'Get all the league entries.',
      description: 'Get all the league entries.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_TFT', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        tier: z.enum([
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
        division: z.enum(['I', 'II', 'III', 'IV']),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LeagueExpV4LeagueEntryDTOSchema)),
  getLolLeagueV4ChallengerleaguesByQueueQueue: oc
    .route({
      method: 'GET',
      path: '/lol/league/v4/challengerleagues/by-queue/{queue}',
      tags: ['league-v4'],
      summary: 'Get the challenger league for given queue.',
      description: 'Get the challenger league for given queue.',
      successDescription: 'Success',
    })
    .input(z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
    .output(LeagueV4LeagueListDTOSchema),
  getLolLeagueV4EntriesByPuuidEncryptedPUUID: oc
    .route({
      method: 'GET',
      path: '/lol/league/v4/entries/by-puuid/{encryptedPUUID}',
      tags: ['league-v4'],
      summary: 'Get league entries in all queues for a given puuid',
      description: 'Get league entries in all queues for a given puuid',
      successDescription: 'Success',
    })
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(z.array(LeagueV4LeagueEntryDTOSchema)),
  getLolLeagueV4EntriesQueueTierDivision: oc
    .route({
      method: 'GET',
      path: '/lol/league/v4/entries/{queue}/{tier}/{division}',
      tags: ['league-v4'],
      summary: 'Get all the league entries.',
      description: 'Get all the league entries.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        division: z.enum(['I', 'II', 'III', 'IV']),
        tier: z.enum(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
        queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LeagueV4LeagueEntryDTOSchema)),
  getLolLeagueV4GrandmasterleaguesByQueueQueue: oc
    .route({
      method: 'GET',
      path: '/lol/league/v4/grandmasterleagues/by-queue/{queue}',
      tags: ['league-v4'],
      summary: 'Get the grandmaster league of a specific queue.',
      description: 'Get the grandmaster league of a specific queue.',
      successDescription: 'Success',
    })
    .input(z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
    .output(LeagueV4LeagueListDTOSchema),
  getLolLeagueV4MasterleaguesByQueueQueue: oc
    .route({
      method: 'GET',
      path: '/lol/league/v4/masterleagues/by-queue/{queue}',
      tags: ['league-v4'],
      summary: 'Get the master league for given queue.',
      description: 'Get the master league for given queue.',
      successDescription: 'Success',
    })
    .input(z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
    .output(LeagueV4LeagueListDTOSchema),
  getLolChallengesV1ChallengesConfig: oc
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
    .output(z.array(LolChallengesV1ChallengeConfigInfoDtoSchema)),
  getLolChallengesV1ChallengesPercentiles: oc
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
    .output(z.record(z.string(), z.record(z.string(), z.number()))),
  getLolChallengesV1ChallengesChallengeIdConfig: oc
    .route({
      method: 'GET',
      path: '/lol/challenges/v1/challenges/{challengeId}/config',
      tags: ['lol-challenges-v1'],
      summary: 'Get challenge configuration (REST)',
      description: 'Get challenge configuration (REST)',
      successDescription: 'Success',
    })
    .input(z.object({ challengeId: z.coerce.bigint().pipe(z.int64()) }))
    .output(LolChallengesV1ChallengeConfigInfoDtoSchema),
  getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevel: oc
    .route({
      method: 'GET',
      path: '/lol/challenges/v1/challenges/{challengeId}/leaderboards/by-level/{level}',
      tags: ['lol-challenges-v1'],
      summary:
        'Return top players for each level. Level must be MASTER, GRANDMASTER or CHALLENGER.',
      description:
        'Return top players for each level. Level must be MASTER, GRANDMASTER or CHALLENGER.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        level: z.enum([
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
        challengeId: z.coerce.bigint().pipe(z.int64()),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LolChallengesV1ApexPlayerInfoDtoSchema)),
  getLolChallengesV1ChallengesChallengeIdPercentiles: oc
    .route({
      method: 'GET',
      path: '/lol/challenges/v1/challenges/{challengeId}/percentiles',
      tags: ['lol-challenges-v1'],
      summary: 'Map of level to percentile of players who have achieved it',
      description: 'Map of level to percentile of players who have achieved it',
      successDescription: 'Success',
    })
    .input(z.object({ challengeId: z.coerce.bigint().pipe(z.int64()) }))
    .output(z.record(z.string(), z.number())),
  getLolChallengesV1PlayerDataPuuid: oc
    .route({
      method: 'GET',
      path: '/lol/challenges/v1/player-data/{puuid}',
      tags: ['lol-challenges-v1'],
      summary: 'Returns player information with list of all progressed challenges (REST)',
      description: 'Returns player information with list of all progressed challenges (REST)',
      successDescription: 'Success',
    })
    .input(z.object({ puuid: z.string() }))
    .output(LolChallengesV1PlayerInfoDtoSchema),
  getLolRsoMatchV1MatchesIds: oc
    .route({
      method: 'GET',
      path: '/lol/rso-match/v1/matches/ids',
      tags: ['lol-rso-match-v1'],
      summary: 'Get a list of match ids by player access token - Includes custom matches',
      description: 'Get a list of match ids by player access token - Includes custom matches',
      successDescription: 'Success',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.enum(['ranked', 'normal', 'tourney', 'tutorial']).exactOptional(),
        queue: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  getLolRsoMatchV1MatchesMatchId: oc
    .route({
      method: 'GET',
      path: '/lol/rso-match/v1/matches/{matchId}',
      tags: ['lol-rso-match-v1'],
      summary: 'Get a match by match id',
      description: 'Get a match by match id',
      successDescription: 'Success',
    })
    .input(z.object({ matchId: z.string() }))
    .output(MatchV5MatchDtoSchema),
  getLolRsoMatchV1MatchesMatchIdTimeline: oc
    .route({
      method: 'GET',
      path: '/lol/rso-match/v1/matches/{matchId}/timeline',
      tags: ['lol-rso-match-v1'],
      summary: 'Get a match timeline by match id',
      description: 'Get a match timeline by match id',
      successDescription: 'Success',
    })
    .input(z.object({ matchId: z.string() }))
    .output(MatchV5TimelineDtoSchema),
  getLolStatusV4PlatformData: oc
    .route({
      method: 'GET',
      path: '/lol/status/v4/platform-data',
      tags: ['lol-status-v4'],
      summary: 'Get League of Legends status for the given platform.',
      description: 'Get League of Legends status for the given platform.',
      successDescription: 'Success',
    })
    .output(LolStatusV4PlatformDataDtoSchema),
  getLorDeckV1DecksMe: oc
    .route({
      method: 'GET',
      path: '/lor/deck/v1/decks/me',
      tags: ['lor-deck-v1'],
      summary: "Get a list of the calling user's decks.",
      description: "Get a list of the calling user's decks.",
      successDescription: 'Success',
    })
    .output(z.array(LorDeckV1DeckDtoSchema)),
  postLorDeckV1DecksMe: oc
    .route({
      method: 'POST',
      path: '/lor/deck/v1/decks/me',
      tags: ['lor-deck-v1'],
      summary: 'Create a new deck for the calling user.',
      description: 'Create a new deck for the calling user.',
      successDescription: 'Success',
    })
    .input(LorDeckV1NewDeckDtoSchema)
    .output(z.string()),
  getLorInventoryV1CardsMe: oc
    .route({
      method: 'GET',
      path: '/lor/inventory/v1/cards/me',
      tags: ['lor-inventory-v1'],
      summary: 'Return a list of cards owned by the calling user.',
      description: 'Return a list of cards owned by the calling user.',
      successDescription: 'Success',
    })
    .output(z.array(LorInventoryV1CardDtoSchema)),
  getLorMatchV1MatchesByPuuidPuuidIds: oc
    .route({
      method: 'GET',
      path: '/lor/match/v1/matches/by-puuid/{puuid}/ids',
      tags: ['lor-match-v1'],
      summary: 'Get a list of match ids by PUUID',
      description: 'Get a list of match ids by PUUID',
      successDescription: 'Success',
    })
    .input(z.object({ puuid: z.string() }))
    .output(z.array(z.string())),
  getLorMatchV1MatchesMatchId: oc
    .route({
      method: 'GET',
      path: '/lor/match/v1/matches/{matchId}',
      tags: ['lor-match-v1'],
      summary: 'Get match by id',
      description: 'Get match by id',
      successDescription: 'Success',
    })
    .input(z.object({ matchId: z.string() }))
    .output(LorMatchV1MatchDtoSchema),
  getLorRankedV1Leaderboards: oc
    .route({
      method: 'GET',
      path: '/lor/ranked/v1/leaderboards',
      tags: ['lor-ranked-v1'],
      summary: 'Get the players in Master tier.',
      description: 'Get the players in Master tier.',
      successDescription: 'Success',
    })
    .output(LorRankedV1LeaderboardDtoSchema),
  getLorStatusV1PlatformData: oc
    .route({
      method: 'GET',
      path: '/lor/status/v1/platform-data',
      tags: ['lor-status-v1'],
      summary: 'Get Legends of Runeterra status for the given platform.',
      description: 'Get Legends of Runeterra status for the given platform.',
      successDescription: 'Success',
    })
    .output(LorStatusV1PlatformDataDtoSchema),
  getLolMatchV5MatchesByPuuidPuuidIds: oc
    .route({
      method: 'GET',
      path: '/lol/match/v5/matches/by-puuid/{puuid}/ids',
      tags: ['match-v5'],
      summary: 'Get a list of match ids by puuid',
      description: 'Get a list of match ids by puuid',
      successDescription: 'Success',
    })
    .input(
      z.object({
        puuid: z.string(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        queue: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.enum(['ranked', 'normal', 'tourney', 'tutorial']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  getLolMatchV5MatchesReplays: oc
    .route({
      method: 'GET',
      path: '/lol/match/v5/matches/replays',
      tags: ['match-v5'],
      summary: 'Get player replays by access token',
      description: 'Get player replays by access token',
      successDescription: 'Success',
    })
    .output(MatchV5ReplayDTOSchema),
  getLolMatchV5MatchesMatchId: oc
    .route({
      method: 'GET',
      path: '/lol/match/v5/matches/{matchId}',
      tags: ['match-v5'],
      summary: 'Get a match by match id',
      description: 'Get a match by match id',
      successDescription: 'Success',
    })
    .input(z.object({ matchId: z.string() }))
    .output(MatchV5MatchDtoSchema),
  getLolMatchV5MatchesMatchIdTimeline: oc
    .route({
      method: 'GET',
      path: '/lol/match/v5/matches/{matchId}/timeline',
      tags: ['match-v5'],
      summary: 'Get a match timeline by match id',
      description: 'Get a match timeline by match id',
      successDescription: 'Success',
    })
    .input(z.object({ matchId: z.string() }))
    .output(MatchV5TimelineDtoSchema),
  getRiftboundContentV1Contents: oc
    .route({
      method: 'GET',
      path: '/riftbound/content/v1/contents',
      tags: ['riftbound-content-v1'],
      summary: 'Get riftbound content',
      description: 'Get riftbound content',
      successDescription: 'Success',
    })
    .input(z.object({ locale: z.string().exactOptional() }))
    .output(RiftboundContentV1RiftboundContentDTOSchema),
  getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUID: oc
    .route({
      method: 'GET',
      path: '/lol/spectator/tft/v5/active-games/by-puuid/{encryptedPUUID}',
      tags: ['spectator-tft-v5'],
      summary: 'Get current game information for the given puuid.',
      description: 'Get current game information for the given puuid.',
      successDescription: 'Success',
    })
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(SpectatorTftV5CurrentGameInfoSchema),
  getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUID: oc
    .route({
      method: 'GET',
      path: '/lol/spectator/v5/active-games/by-summoner/{encryptedPUUID}',
      tags: ['spectator-v5'],
      summary: 'Get current game information for the given puuid.',
      description: 'Get current game information for the given puuid.',
      successDescription: 'Success',
    })
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(SpectatorV5CurrentGameInfoSchema),
  getLolSummonerV4SummonersByPuuidEncryptedPUUID: oc
    .route({
      method: 'GET',
      path: '/lol/summoner/v4/summoners/by-puuid/{encryptedPUUID}',
      tags: ['summoner-v4'],
      summary: 'Get a summoner by PUUID.',
      description: 'Get a summoner by PUUID.',
      successDescription: 'Success',
    })
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(SummonerV4SummonerDTOSchema),
  getLolSummonerV4SummonersMe: oc
    .route({
      method: 'GET',
      path: '/lol/summoner/v4/summoners/me',
      tags: ['summoner-v4'],
      summary: 'Get a summoner by access token.',
      description: 'Get a summoner by access token.',
      successDescription: 'Success',
    })
    .output(SummonerV4SummonerDTOSchema),
  getTftLeagueV1ByPuuidPuuid: oc
    .route({
      method: 'GET',
      path: '/tft/league/v1/by-puuid/{puuid}',
      tags: ['tft-league-v1'],
      summary: 'Get league entries in all queues for a given puuid',
      description: 'Get league entries in all queues for a given puuid',
      successDescription: 'Success',
    })
    .input(z.object({ puuid: z.string() }))
    .output(z.array(TftLeagueV1LeagueEntryDTOSchema)),
  getTftLeagueV1Challenger: oc
    .route({
      method: 'GET',
      path: '/tft/league/v1/challenger',
      tags: ['tft-league-v1'],
      summary: 'Get the challenger league.',
      description: 'Get the challenger league.',
      successDescription: 'Success',
    })
    .input(z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }))
    .output(TftLeagueV1LeagueListDTOSchema),
  getTftLeagueV1EntriesTierDivision: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TftLeagueV1LeagueEntryDTOSchema)),
  getTftLeagueV1Grandmaster: oc
    .route({
      method: 'GET',
      path: '/tft/league/v1/grandmaster',
      tags: ['tft-league-v1'],
      summary: 'Get the grandmaster league.',
      description: 'Get the grandmaster league.',
      successDescription: 'Success',
    })
    .input(z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }))
    .output(TftLeagueV1LeagueListDTOSchema),
  getTftLeagueV1Master: oc
    .route({
      method: 'GET',
      path: '/tft/league/v1/master',
      tags: ['tft-league-v1'],
      summary: 'Get the master league.',
      description: 'Get the master league.',
      successDescription: 'Success',
    })
    .input(z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }))
    .output(TftLeagueV1LeagueListDTOSchema),
  getTftLeagueV1RatedLaddersQueueTop: oc
    .route({
      method: 'GET',
      path: '/tft/league/v1/rated-ladders/{queue}/top',
      tags: ['tft-league-v1'],
      summary: 'Get the top rated ladder for given queue',
      description: 'Get the top rated ladder for given queue',
      successDescription: 'Success',
    })
    .input(z.object({ queue: z.literal('RANKED_TFT_TURBO') }))
    .output(z.array(TftLeagueV1TopRatedLadderEntryDtoSchema)),
  getTftMatchV1MatchesByPuuidPuuidIds: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  getTftMatchV1MatchesMatchId: oc
    .route({
      method: 'GET',
      path: '/tft/match/v1/matches/{matchId}',
      tags: ['tft-match-v1'],
      summary: 'Get a match by match id',
      description: 'Get a match by match id',
      successDescription: 'Success',
    })
    .input(z.object({ matchId: z.string() }))
    .output(TftMatchV1MatchDtoSchema),
  getTftStatusV1PlatformData: oc
    .route({
      method: 'GET',
      path: '/tft/status/v1/platform-data',
      tags: ['tft-status-v1'],
      summary: 'Get Teamfight Tactics status for the given platform.',
      description: 'Get Teamfight Tactics status for the given platform.',
      successDescription: 'Success',
    })
    .output(TftStatusV1PlatformDataDtoSchema),
  getTftSummonerV1SummonersByPuuidEncryptedPUUID: oc
    .route({
      method: 'GET',
      path: '/tft/summoner/v1/summoners/by-puuid/{encryptedPUUID}',
      tags: ['tft-summoner-v1'],
      summary: 'Get a summoner by PUUID.',
      description: 'Get a summoner by PUUID.',
      successDescription: 'Success',
    })
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(TftSummonerV1SummonerDTOSchema),
  getTftSummonerV1SummonersMe: oc
    .route({
      method: 'GET',
      path: '/tft/summoner/v1/summoners/me',
      tags: ['tft-summoner-v1'],
      summary: 'Get a summoner by access token.',
      description: 'Get a summoner by access token.',
      successDescription: 'Success',
    })
    .output(TftSummonerV1SummonerDTOSchema),
  postLolTournamentStubV5Codes: oc
    .route({
      method: 'POST',
      path: '/lol/tournament-stub/v5/codes',
      tags: ['tournament-stub-v5'],
      summary: 'Create a tournament code for the given tournament - Stub method',
      description: 'Create a tournament code for the given tournament - Stub method',
      successDescription: 'Success',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tournamentId: z.coerce.bigint().pipe(z.int64()),
        allowedParticipants: z
          .array(z.string())
          .meta({
            description:
              'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
          })
          .exactOptional(),
        metadata: z
          .string()
          .meta({
            description:
              'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
          })
          .exactOptional(),
        teamSize: z
          .int32()
          .min(1)
          .max(5)
          .meta({ description: 'The team size of the game. Valid values are 1-5.' }),
        pickType: z
          .enum(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT'])
          .meta({
            description:
              'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
          }),
        mapType: z
          .enum(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC'])
          .meta({
            description:
              'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
          }),
        spectatorType: z
          .enum(['NONE', 'LOBBYONLY', 'ALL'])
          .meta({
            description:
              'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
          }),
        enoughPlayers: z
          .boolean()
          .meta({ description: 'Checks if allowed participants are enough to make full teams.' }),
      }),
    )
    .output(z.array(z.string())),
  getLolTournamentStubV5CodesTournamentCode: oc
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
    .input(z.object({ tournamentCode: z.string() }))
    .output(TournamentStubV5TournamentCodeV5DTOSchema),
  getLolTournamentStubV5LobbyEventsByCodeTournamentCode: oc
    .route({
      method: 'GET',
      path: '/lol/tournament-stub/v5/lobby-events/by-code/{tournamentCode}',
      tags: ['tournament-stub-v5'],
      summary: 'Gets a list of lobby events by tournament code - Stub method',
      description: 'Gets a list of lobby events by tournament code - Stub method',
      successDescription: 'Success',
    })
    .input(z.object({ tournamentCode: z.string() }))
    .output(TournamentStubV5LobbyEventV5DTOWrapperSchema),
  postLolTournamentStubV5Providers: oc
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
    .output(z.int32()),
  postLolTournamentStubV5Tournaments: oc
    .route({
      method: 'POST',
      path: '/lol/tournament-stub/v5/tournaments',
      tags: ['tournament-stub-v5'],
      summary: 'Creates a tournament and returns its ID - Stub method',
      description: 'Creates a tournament and returns its ID - Stub method',
      successDescription: 'Success',
    })
    .input(TournamentStubV5TournamentRegistrationParametersV5Schema)
    .output(z.int32()),
  postLolTournamentV5Codes: oc
    .route({
      method: 'POST',
      path: '/lol/tournament/v5/codes',
      tags: ['tournament-v5'],
      summary: 'Create a tournament code for the given tournament.',
      description: 'Create a tournament code for the given tournament.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        tournamentId: z.coerce.bigint().pipe(z.int64()),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        allowedParticipants: z
          .array(z.string())
          .meta({
            description:
              'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
          })
          .exactOptional(),
        metadata: z
          .string()
          .meta({
            description:
              'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
          })
          .exactOptional(),
        teamSize: z
          .int32()
          .min(1)
          .max(5)
          .meta({ description: 'The team size of the game. Valid values are 1-5.' }),
        pickType: z
          .enum(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT'])
          .meta({
            description:
              'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
          }),
        mapType: z
          .enum(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC'])
          .meta({
            description:
              'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
          }),
        spectatorType: z
          .enum(['NONE', 'LOBBYONLY', 'ALL'])
          .meta({
            description:
              'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
          }),
        enoughPlayers: z
          .boolean()
          .meta({ description: 'Checks if allowed participants are enough to make full teams.' }),
      }),
    )
    .output(z.array(z.string())),
  getLolTournamentV5CodesTournamentCode: oc
    .route({
      method: 'GET',
      path: '/lol/tournament/v5/codes/{tournamentCode}',
      tags: ['tournament-v5'],
      summary: 'Returns the tournament code DTO associated with a tournament code string.',
      description: 'Returns the tournament code DTO associated with a tournament code string.',
      successDescription: 'Success',
    })
    .input(z.object({ tournamentCode: z.string() }))
    .output(TournamentV5TournamentCodeV5DTOSchema),
  putLolTournamentV5CodesTournamentCode: oc
    .route({
      method: 'PUT',
      path: '/lol/tournament/v5/codes/{tournamentCode}',
      tags: ['tournament-v5'],
      summary: 'Update the pick type, map, spectator type, or allowed puuids for a code.',
      description: 'Update the pick type, map, spectator type, or allowed puuids for a code.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        tournamentCode: z.string(),
        allowedParticipants: z
          .array(z.string())
          .meta({
            description:
              'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
          })
          .exactOptional(),
        pickType: z
          .enum(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT'])
          .meta({
            description:
              'The pick type\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
          }),
        mapType: z
          .enum(['SUMMONERS_RIFT', 'HOWLING_ABYSS'])
          .meta({
            description:
              'The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)',
          }),
        spectatorType: z
          .enum(['NONE', 'LOBBYONLY', 'ALL'])
          .meta({
            description: 'The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
          }),
      }),
    ),
  getLolTournamentV5GamesByCodeTournamentCode: oc
    .route({
      method: 'GET',
      path: '/lol/tournament/v5/games/by-code/{tournamentCode}',
      tags: ['tournament-v5'],
      summary: 'Get games details',
      description:
        "Get games details\n## Implementation Notes\nAdditional endpoint to get tournament games. From this endpoint, you are able to get participants PUUID (the callback doesn't contain this info).\n\nYou can also use it to check if the game was recorded and validate callbacks. If the endpoint returns the game, it means a callback was attempted.\n\nThis will only work for tournament codes created after November 10, 2023.",
      successDescription: 'Success',
    })
    .input(z.object({ tournamentCode: z.string() }))
    .output(z.array(TournamentV5TournamentGamesV5Schema)),
  getLolTournamentV5LobbyEventsByCodeTournamentCode: oc
    .route({
      method: 'GET',
      path: '/lol/tournament/v5/lobby-events/by-code/{tournamentCode}',
      tags: ['tournament-v5'],
      summary: 'Gets a list of lobby events by tournament code.',
      description: 'Gets a list of lobby events by tournament code.',
      successDescription: 'Success',
    })
    .input(z.object({ tournamentCode: z.string() }))
    .output(TournamentV5LobbyEventV5DTOWrapperSchema),
  postLolTournamentV5Providers: oc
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
    .output(z.int32()),
  postLolTournamentV5Tournaments: oc
    .route({
      method: 'POST',
      path: '/lol/tournament/v5/tournaments',
      tags: ['tournament-v5'],
      summary: 'Creates a tournament and returns its ID.',
      description: 'Creates a tournament and returns its ID.',
      successDescription: 'Success',
    })
    .input(TournamentV5TournamentRegistrationParametersV5Schema)
    .output(z.int32()),
  getValMatchConsoleV1MatchesMatchId: oc
    .route({
      method: 'GET',
      path: '/val/match/console/v1/matches/{matchId}',
      tags: ['val-console-match-v1'],
      summary: 'Get match by id',
      description: 'Get match by id',
      successDescription: 'Success',
    })
    .input(z.object({ matchId: z.string() }))
    .output(ValConsoleMatchV1MatchDtoSchema),
  getValMatchConsoleV1MatchlistsByPuuidPuuid: oc
    .route({
      method: 'GET',
      path: '/val/match/console/v1/matchlists/by-puuid/{puuid}',
      tags: ['val-console-match-v1'],
      summary: 'Get matchlist for games played by puuid and platform type',
      description: 'Get matchlist for games played by puuid and platform type',
      successDescription: 'Success',
    })
    .input(z.object({ puuid: z.string(), platformType: z.enum(['playstation', 'xbox']) }))
    .output(ValConsoleMatchV1MatchlistDtoSchema),
  getValMatchConsoleV1RecentMatchesByQueueQueue: oc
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
    .output(ValConsoleMatchV1RecentMatchesDtoSchema),
  getValConsoleRankedV1LeaderboardsByActActId: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ValConsoleRankedV1LeaderboardDtoSchema),
  getValContentV1Contents: oc
    .route({
      method: 'GET',
      path: '/val/content/v1/contents',
      tags: ['val-content-v1'],
      summary: 'Get content optionally filtered by locale',
      description: 'Get content optionally filtered by locale',
      successDescription: 'Success',
    })
    .input(z.object({ locale: z.string().exactOptional() }))
    .output(ValContentV1ContentDtoSchema),
  getValMatchV1MatchesMatchId: oc
    .route({
      method: 'GET',
      path: '/val/match/v1/matches/{matchId}',
      tags: ['val-match-v1'],
      summary: 'Get match by id',
      description: 'Get match by id',
      successDescription: 'Success',
    })
    .input(z.object({ matchId: z.string() }))
    .output(ValMatchV1MatchDtoSchema),
  getValMatchV1MatchlistsByPuuidPuuid: oc
    .route({
      method: 'GET',
      path: '/val/match/v1/matchlists/by-puuid/{puuid}',
      tags: ['val-match-v1'],
      summary: 'Get matchlist for games played by puuid',
      description: 'Get matchlist for games played by puuid',
      successDescription: 'Success',
    })
    .input(z.object({ puuid: z.string() }))
    .output(ValMatchV1MatchlistDtoSchema),
  getValMatchV1RecentMatchesByQueueQueue: oc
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
    .output(ValMatchV1RecentMatchesDtoSchema),
  getValRankedV1LeaderboardsByActActId: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ValRankedV1LeaderboardDtoSchema),
  getValStatusV1PlatformData: oc
    .route({
      method: 'GET',
      path: '/val/status/v1/platform-data',
      tags: ['val-status-v1'],
      summary: 'Get VALORANT status for the given platform.',
      description: 'Get VALORANT status for the given platform.',
      successDescription: 'Success',
    })
    .output(ValStatusV1PlatformDataDtoSchema),
}
