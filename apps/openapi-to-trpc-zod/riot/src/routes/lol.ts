import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(z.array(ChampionMasteryV4ChampionMasteryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionId: t.procedure
    .input(z.object({ encryptedPUUID: z.string(), championId: z.int32() }))
    .output(ChampionMasteryV4ChampionMasteryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTop: t.procedure
    .input(z.object({ encryptedPUUID: z.string(), count: z.int32().exactOptional() }))
    .output(z.array(ChampionMasteryV4ChampionMasteryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ScoresByPuuidEncryptedPUUID: t.procedure
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolPlatformV3ChampionRotations: t.procedure.output(ChampionV3ChampionInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolClashV1PlayersByPuuidPuuid: t.procedure
    .input(z.object({ puuid: z.string() }))
    .output(z.array(ClashV1PlayerDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1TeamsTeamId: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(ClashV1TeamDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1Tournaments: t.procedure.output(z.array(ClashV1TournamentDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolClashV1TournamentsByTeamTeamId: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(ClashV1TournamentDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1TournamentsTournamentId: t.procedure
    .input(z.object({ tournamentId: z.int32() }))
    .output(ClashV1TournamentDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueExpV4EntriesQueueTierDivision: t.procedure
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
        page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(LeagueExpV4LeagueEntryDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4ChallengerleaguesByQueueQueue: t.procedure
    .input(z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
    .output(LeagueV4LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4EntriesByPuuidEncryptedPUUID: t.procedure
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(z.array(LeagueV4LeagueEntryDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4EntriesQueueTierDivision: t.procedure
    .input(
      z.object({
        division: z.enum(['I', 'II', 'III', 'IV']),
        tier: z.enum(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
        queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(LeagueV4LeagueEntryDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4GrandmasterleaguesByQueueQueue: t.procedure
    .input(z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
    .output(LeagueV4LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4MasterleaguesByQueueQueue: t.procedure
    .input(z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }))
    .output(LeagueV4LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesConfig: t.procedure
    .output(z.array(LolChallengesV1ChallengeConfigInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesPercentiles: t.procedure
    .output(z.record(z.string(), z.record(z.string(), z.number())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdConfig: t.procedure
    .input(
      z.object({
        challengeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(LolChallengesV1ChallengeConfigInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevel: t.procedure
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
        challengeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(z.array(LolChallengesV1ApexPlayerInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdPercentiles: t.procedure
    .input(
      z.object({
        challengeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.record(z.string(), z.number()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1PlayerDataPuuid: t.procedure
    .input(z.object({ puuid: z.string() }))
    .output(LolChallengesV1PlayerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesIds: t.procedure
    .input(
      z.object({
        count: z.int32().exactOptional(),
        start: z.int32().exactOptional(),
        type: z.enum(['ranked', 'normal', 'tourney', 'tutorial']).exactOptional(),
        queue: z.int32().exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesMatchId: t.procedure
    .input(z.object({ matchId: z.string() }))
    .output(MatchV5MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesMatchIdTimeline: t.procedure
    .input(z.object({ matchId: z.string() }))
    .output(MatchV5TimelineDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolStatusV4PlatformData: t.procedure.output(LolStatusV4PlatformDataDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolMatchV5MatchesByPuuidPuuidIds: t.procedure
    .input(
      z.object({
        puuid: z.string(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        queue: z.int32().exactOptional(),
        type: z.enum(['ranked', 'normal', 'tourney', 'tutorial']).exactOptional(),
        start: z.int32().exactOptional(),
        count: z.int32().exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolMatchV5MatchesReplays: t.procedure.output(MatchV5ReplayDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLolMatchV5MatchesMatchId: t.procedure
    .input(z.object({ matchId: z.string() }))
    .output(MatchV5MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolMatchV5MatchesMatchIdTimeline: t.procedure
    .input(z.object({ matchId: z.string() }))
    .output(MatchV5TimelineDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUID: t.procedure
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(SpectatorTftV5CurrentGameInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUID: t.procedure
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(SpectatorV5CurrentGameInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSummonerV4SummonersByPuuidEncryptedPUUID: t.procedure
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(SummonerV4SummonerDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSummonerV4SummonersMe: t.procedure.output(SummonerV4SummonerDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLolTournamentStubV5Codes: t.procedure
    .input(
      z.object({
        count: z.int32().exactOptional(),
        tournamentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentStubV5CodesTournamentCode: t.procedure
    .input(z.object({ tournamentCode: z.string() }))
    .output(TournamentStubV5TournamentCodeV5DTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentStubV5LobbyEventsByCodeTournamentCode: t.procedure
    .input(z.object({ tournamentCode: z.string() }))
    .output(TournamentStubV5LobbyEventV5DTOWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentStubV5Providers: t.procedure
    .input(TournamentStubV5ProviderRegistrationParametersV5Schema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentStubV5Tournaments: t.procedure
    .input(TournamentStubV5TournamentRegistrationParametersV5Schema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Codes: t.procedure
    .input(
      z.object({
        tournamentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        count: z.int32().exactOptional(),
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
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5CodesTournamentCode: t.procedure
    .input(z.object({ tournamentCode: z.string() }))
    .output(TournamentV5TournamentCodeV5DTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLolTournamentV5CodesTournamentCode: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5GamesByCodeTournamentCode: t.procedure
    .input(z.object({ tournamentCode: z.string() }))
    .output(z.array(TournamentV5TournamentGamesV5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5LobbyEventsByCodeTournamentCode: t.procedure
    .input(z.object({ tournamentCode: z.string() }))
    .output(TournamentV5LobbyEventV5DTOWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Providers: t.procedure
    .input(TournamentV5ProviderRegistrationParametersV5Schema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Tournaments: t.procedure
    .input(TournamentV5TournamentRegistrationParametersV5Schema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
