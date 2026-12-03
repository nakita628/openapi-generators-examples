import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const lolRouter = t.router({
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUID: t.procedure
    .input(v.object({ encryptedPUUID: v.string() }))
    .output(v.array(ChampionMasteryV4ChampionMasteryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionId: t.procedure
    .input(
      v.object({
        encryptedPUUID: v.string(),
        championId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ChampionMasteryV4ChampionMasteryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTop: t.procedure
    .input(
      v.object({
        encryptedPUUID: v.string(),
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(ChampionMasteryV4ChampionMasteryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ScoresByPuuidEncryptedPUUID: t.procedure
    .input(v.object({ encryptedPUUID: v.string() }))
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolPlatformV3ChampionRotations: t.procedure.output(ChampionV3ChampionInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolClashV1PlayersByPuuidPuuid: t.procedure
    .input(v.object({ puuid: v.string() }))
    .output(v.array(ClashV1PlayerDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1TeamsTeamId: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(ClashV1TeamDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1Tournaments: t.procedure.output(v.array(ClashV1TournamentDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolClashV1TournamentsByTeamTeamId: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(ClashV1TournamentDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1TournamentsTournamentId: t.procedure
    .input(
      v.object({
        tournamentId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ClashV1TournamentDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueExpV4EntriesQueueTierDivision: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(LeagueExpV4LeagueEntryDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4ChallengerleaguesByQueueQueue: t.procedure
    .input(v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
    .output(LeagueV4LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4EntriesByPuuidEncryptedPUUID: t.procedure
    .input(v.object({ encryptedPUUID: v.string() }))
    .output(v.array(LeagueV4LeagueEntryDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4EntriesQueueTierDivision: t.procedure
    .input(
      v.object({
        division: v.picklist(['I', 'II', 'III', 'IV']),
        tier: v.picklist(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
        queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(LeagueV4LeagueEntryDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4GrandmasterleaguesByQueueQueue: t.procedure
    .input(v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
    .output(LeagueV4LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4MasterleaguesByQueueQueue: t.procedure
    .input(v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
    .output(LeagueV4LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesConfig: t.procedure
    .output(v.array(LolChallengesV1ChallengeConfigInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesPercentiles: t.procedure
    .output(v.record(v.string(), v.record(v.string(), v.number())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdConfig: t.procedure
    .input(
      v.object({
        challengeId: v.pipe(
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
    .output(LolChallengesV1ChallengeConfigInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevel: t.procedure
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
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(LolChallengesV1ApexPlayerInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdPercentiles: t.procedure
    .input(
      v.object({
        challengeId: v.pipe(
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
    .output(v.record(v.string(), v.number()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1PlayerDataPuuid: t.procedure
    .input(v.object({ puuid: v.string() }))
    .output(LolChallengesV1PlayerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesIds: t.procedure
    .input(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          type: v.picklist(['ranked', 'normal', 'tourney', 'tutorial']),
          queue: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          endTime: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          startTime: v.pipe(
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
      ),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesMatchId: t.procedure
    .input(v.object({ matchId: v.string() }))
    .output(MatchV5MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesMatchIdTimeline: t.procedure
    .input(v.object({ matchId: v.string() }))
    .output(MatchV5TimelineDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolStatusV4PlatformData: t.procedure.output(LolStatusV4PlatformDataDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolMatchV5MatchesByPuuidPuuidIds: t.procedure
    .input(
      v.object({
        puuid: v.string(),
        startTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        queue: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        type: v.optional(v.picklist(['ranked', 'normal', 'tourney', 'tutorial'])),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolMatchV5MatchesReplays: t.procedure.output(MatchV5ReplayDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolMatchV5MatchesMatchId: t.procedure
    .input(v.object({ matchId: v.string() }))
    .output(MatchV5MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolMatchV5MatchesMatchIdTimeline: t.procedure
    .input(v.object({ matchId: v.string() }))
    .output(MatchV5TimelineDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUID: t.procedure
    .input(v.object({ encryptedPUUID: v.string() }))
    .output(SpectatorTftV5CurrentGameInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUID: t.procedure
    .input(v.object({ encryptedPUUID: v.string() }))
    .output(SpectatorV5CurrentGameInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSummonerV4SummonersByPuuidEncryptedPUUID: t.procedure
    .input(v.object({ encryptedPUUID: v.string() }))
    .output(SummonerV4SummonerDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSummonerV4SummonersMe: t.procedure.output(SummonerV4SummonerDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLolTournamentStubV5Codes: t.procedure
    .input(
      v.object({
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        tournamentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentStubV5CodesTournamentCode: t.procedure
    .input(v.object({ tournamentCode: v.string() }))
    .output(TournamentStubV5TournamentCodeV5DTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentStubV5LobbyEventsByCodeTournamentCode: t.procedure
    .input(v.object({ tournamentCode: v.string() }))
    .output(TournamentStubV5LobbyEventV5DTOWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentStubV5Providers: t.procedure
    .input(TournamentStubV5ProviderRegistrationParametersV5Schema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentStubV5Tournaments: t.procedure
    .input(TournamentStubV5TournamentRegistrationParametersV5Schema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Codes: t.procedure
    .input(
      v.object({
        tournamentId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5CodesTournamentCode: t.procedure
    .input(v.object({ tournamentCode: v.string() }))
    .output(TournamentV5TournamentCodeV5DTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLolTournamentV5CodesTournamentCode: t.procedure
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
          v.description(
            'The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)',
          ),
        ),
        spectatorType: v.pipe(
          v.picklist(['NONE', 'LOBBYONLY', 'ALL']),
          v.description('The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5GamesByCodeTournamentCode: t.procedure
    .input(v.object({ tournamentCode: v.string() }))
    .output(v.array(TournamentV5TournamentGamesV5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5LobbyEventsByCodeTournamentCode: t.procedure
    .input(v.object({ tournamentCode: v.string() }))
    .output(TournamentV5LobbyEventV5DTOWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Providers: t.procedure
    .input(TournamentV5ProviderRegistrationParametersV5Schema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Tournaments: t.procedure
    .input(TournamentV5TournamentRegistrationParametersV5Schema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
