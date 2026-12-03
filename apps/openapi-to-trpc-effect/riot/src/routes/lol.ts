import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ChampionMasteryV4ChampionMasteryDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPUUID: Schema.String,
          championId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChampionMasteryV4ChampionMasteryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPUUID: Schema.String,
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ChampionMasteryV4ChampionMasteryDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChampionMasteryV4ScoresByPuuidEncryptedPUUID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolPlatformV3ChampionRotations: t.procedure
    .output(Schema.toStandardSchemaV1(ChampionV3ChampionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1PlayersByPuuidPuuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClashV1PlayerDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1TeamsTeamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClashV1TeamDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1Tournaments: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ClashV1TournamentDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1TournamentsByTeamTeamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClashV1TournamentDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolClashV1TournamentsTournamentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tournamentId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClashV1TournamentDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueExpV4EntriesQueueTierDivision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals([
            'RANKED_SOLO_5x5',
            'RANKED_TFT',
            'RANKED_FLEX_SR',
            'RANKED_FLEX_TT',
          ]),
          tier: Schema.Literals([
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
          division: Schema.Literals(['I', 'II', 'III', 'IV']),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LeagueExpV4LeagueEntryDTOSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4ChallengerleaguesByQueueQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeagueV4LeagueListDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4EntriesByPuuidEncryptedPUUID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(LeagueV4LeagueEntryDTOSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4EntriesQueueTierDivision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          division: Schema.Literals(['I', 'II', 'III', 'IV']),
          tier: Schema.Literals([
            'DIAMOND',
            'EMERALD',
            'PLATINUM',
            'GOLD',
            'SILVER',
            'BRONZE',
            'IRON',
          ]),
          queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LeagueV4LeagueEntryDTOSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4GrandmasterleaguesByQueueQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeagueV4LeagueListDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolLeagueV4MasterleaguesByQueueQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeagueV4LeagueListDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesConfig: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LolChallengesV1ChallengeConfigInfoDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesPercentiles: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Number)),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challengeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LolChallengesV1ChallengeConfigInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.Literals([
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
          challengeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LolChallengesV1ApexPlayerInfoDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1ChallengesChallengeIdPercentiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challengeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Number)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolChallengesV1PlayerDataPuuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })))
    .output(Schema.toStandardSchemaV1(LolChallengesV1PlayerInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          type: Schema.optionalKey(Schema.Literals(['ranked', 'normal', 'tourney', 'tutorial'])),
          queue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          endTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          startTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesMatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MatchV5MatchDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolRsoMatchV1MatchesMatchIdTimeline: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MatchV5TimelineDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolStatusV4PlatformData: t.procedure
    .output(Schema.toStandardSchemaV1(LolStatusV4PlatformDataDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolMatchV5MatchesByPuuidPuuidIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          puuid: Schema.String,
          startTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          endTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          queue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          type: Schema.optionalKey(Schema.Literals(['ranked', 'normal', 'tourney', 'tutorial'])),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolMatchV5MatchesReplays: t.procedure
    .output(Schema.toStandardSchemaV1(MatchV5ReplayDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolMatchV5MatchesMatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MatchV5MatchDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolMatchV5MatchesMatchIdTimeline: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MatchV5TimelineDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })))
    .output(Schema.toStandardSchemaV1(SpectatorTftV5CurrentGameInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })))
    .output(Schema.toStandardSchemaV1(SpectatorV5CurrentGameInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSummonerV4SummonersByPuuidEncryptedPUUID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummonerV4SummonerDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolSummonerV4SummonersMe: t.procedure
    .output(Schema.toStandardSchemaV1(SummonerV4SummonerDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentStubV5Codes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tournamentId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          allowedParticipants: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
            }),
          ),
          teamSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5),
          ).annotate({ description: 'The team size of the game. Valid values are 1-5.' }),
          pickType: Schema.Literals([
            'BLIND_PICK',
            'DRAFT_MODE',
            'ALL_RANDOM',
            'TOURNAMENT_DRAFT',
          ]).annotate({
            description:
              'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
          }),
          mapType: Schema.Literals(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC']).annotate({
            description:
              'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
          }),
          spectatorType: Schema.Literals(['NONE', 'LOBBYONLY', 'ALL']).annotate({
            description:
              'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
          }),
          enoughPlayers: Schema.Boolean.annotate({
            description: 'Checks if allowed participants are enough to make full teams.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentStubV5CodesTournamentCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(TournamentStubV5TournamentCodeV5DTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentStubV5LobbyEventsByCodeTournamentCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(TournamentStubV5LobbyEventV5DTOWrapperSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentStubV5Providers: t.procedure
    .input(Schema.toStandardSchemaV1(TournamentStubV5ProviderRegistrationParametersV5Schema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentStubV5Tournaments: t.procedure
    .input(Schema.toStandardSchemaV1(TournamentStubV5TournamentRegistrationParametersV5Schema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Codes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tournamentId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          allowedParticipants: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
            }),
          ),
          teamSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5),
          ).annotate({ description: 'The team size of the game. Valid values are 1-5.' }),
          pickType: Schema.Literals([
            'BLIND_PICK',
            'DRAFT_MODE',
            'ALL_RANDOM',
            'TOURNAMENT_DRAFT',
          ]).annotate({
            description:
              'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
          }),
          mapType: Schema.Literals(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC']).annotate({
            description:
              'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
          }),
          spectatorType: Schema.Literals(['NONE', 'LOBBYONLY', 'ALL']).annotate({
            description:
              'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
          }),
          enoughPlayers: Schema.Boolean.annotate({
            description: 'Checks if allowed participants are enough to make full teams.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5CodesTournamentCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(TournamentV5TournamentCodeV5DTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLolTournamentV5CodesTournamentCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tournamentCode: Schema.String,
          allowedParticipants: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
            }),
          ),
          pickType: Schema.Literals([
            'BLIND_PICK',
            'DRAFT_MODE',
            'ALL_RANDOM',
            'TOURNAMENT_DRAFT',
          ]).annotate({
            description:
              'The pick type\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
          }),
          mapType: Schema.Literals(['SUMMONERS_RIFT', 'HOWLING_ABYSS']).annotate({
            description:
              'The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)',
          }),
          spectatorType: Schema.Literals(['NONE', 'LOBBYONLY', 'ALL']).annotate({
            description: 'The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5GamesByCodeTournamentCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TournamentV5TournamentGamesV5Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLolTournamentV5LobbyEventsByCodeTournamentCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(TournamentV5LobbyEventV5DTOWrapperSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Providers: t.procedure
    .input(Schema.toStandardSchemaV1(TournamentV5ProviderRegistrationParametersV5Schema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLolTournamentV5Tournaments: t.procedure
    .input(Schema.toStandardSchemaV1(TournamentV5TournamentRegistrationParametersV5Schema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
