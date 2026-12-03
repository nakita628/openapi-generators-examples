import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BoxScoreSchema,
  BoxScoreV3Schema,
  ByeSchema,
  DailyFantasyPlayerSchema,
  DailyFantasyScoringSchema,
  DfsSlateSchema,
  FantasyDefenseGameSchema,
  FantasyDefenseSeasonSchema,
  FantasyPlayerSchema,
  GameSchema,
  InjurySchema,
  NewsSchema,
  PlayerDetailSchema,
  PlayerGameRedZoneSchema,
  PlayerGameSchema,
  PlayerInfoSchema,
  PlayerOwnershipSchema,
  PlayerSchema,
  PlayerSeasonRedZoneSchema,
  PlayerSeasonSchema,
  PlayerSeasonThirdDownSchema,
  ScheduleSchema,
  ScoreSchema,
  StadiumSchema,
  StandingSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
  TimeframeSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatActiveBoxScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatAllTeams: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatAreAnyGamesInProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoreSeasonWeekHometeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          hometeam: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoxScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoreByScoreIDV3Scoreid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          scoreid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoxScoreV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoreV3SeasonWeekHometeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          hometeam: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoxScoreV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDeltaSeasonWeekMinutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          minutes: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          playerstoinclude: Schema.Literals(['all', 'fantasy', 'idp']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          minutes: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoxScoreV3Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatByesSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ByeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCurrentSeason: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCurrentWeek: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDailyFantasyPlayersDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          date: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DailyFantasyPlayerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDailyFantasyPointsDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          date: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DailyFantasyScoringSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          date: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DfsSlateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByWeekSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DfsSlateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseByGameSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FantasyDefenseGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseByGameByTeamSeasonWeekTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          team: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FantasyDefenseGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseBySeasonSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FantasyDefenseSeasonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyDefenseBySeasonByTeamSeasonTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          team: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FantasyDefenseSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyPlayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FantasyPlayerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFantasyPlayersIDP: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FantasyPlayerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFinalBoxScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFreeAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGameLeagueLeadersSeasonWeekPositionColumn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          position: Schema.Literals([
            'ALL',
            'OFFENSE',
            'QB',
            'RB',
            'WR',
            'TE',
            'DEFENSE',
            'DL',
            'LB',
            'DB',
            'K',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('ALL'))),
          column: Schema.Literals([
            'FantasyPoints',
            'PassingYards',
            'RushingYards',
            'Receptions',
            'Sacks',
            'Interceptions',
            'Touchdowns',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGameStatsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGameStatsByWeekSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuriesSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InjurySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuriesSeasonWeekTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          team: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InjurySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatLastCompletedSeason: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatLastCompletedWeek: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatLiveBoxScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNews: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(NewsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByDateDate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, date: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(NewsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByPlayerIDPlayerid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, playerid: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NewsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByTeamTeam: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, team: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(NewsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerPlayerid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          playerid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGameRedZoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameRedZoneInsideTenStatsSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGameRedZoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameRedZoneStatsSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGameRedZoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayerid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          playerid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['JSON', 'XML']),
          season: Schema.String,
          playerid: Schema.String,
          numberofgames: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByTeamSeasonWeekTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          team: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByWeekSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          minutes: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsDeltaMinutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          minutes: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerOwnershipSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerOwnershipSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonRedZoneInsideFiveStatsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonRedZoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonRedZoneInsideTenStatsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonRedZoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonRedZoneStatsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonRedZoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByPlayerIDSeasonPlayerid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          playerid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByTeamSeasonTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          team: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonThirdDownStatsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonThirdDownSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayersTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          team: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerDetailSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatProBowlersSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRecentlyUpdatedBoxScoresMinutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          minutes: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRookiesSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSchedulesSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatScoresSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatScoresByDateDate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, date: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatScoresByWeekSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.String, season: Schema.String, week: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSeasonLeagueLeadersSeasonPositionColumn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          position: Schema.Literals([
            'ALL',
            'OFFENSE',
            'QB',
            'RB',
            'WR',
            'TE',
            'DEFENSE',
            'DL',
            'LB',
            'DB',
            'K',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('ALL'))),
          column: Schema.Literals([
            'FantasyPoints',
            'PassingYards',
            'RushingYards',
            'Receptions',
            'Sacks',
            'Interceptions',
            'Touchdowns',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSimulatedBoxScoresV3Numberofplays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          numberofplays: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoxScoreV3Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSimulatedScoresNumberofplays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          numberofplays: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStadiums: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(StadiumSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStandingsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(StandingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsSeasonWeek: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['JSON', 'XML']),
          season: Schema.String,
          teamid: Schema.String,
          numberofgames: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamSeasonStatsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSeasonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeams: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, season: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTimeframesType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String, type: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TimeframeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingSeason: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingWeek: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
