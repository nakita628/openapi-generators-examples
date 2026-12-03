import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AdvancedGameStatSchema,
  AdvancedSeasonStatSchema,
  BoxScoreSchema,
  CoachSchema,
  ConferenceSPRatingSchema,
  ConferenceSchema,
  DraftPickSchema,
  DraftPositionSchema,
  DraftTeamSchema,
  DriveSchema,
  GameLinesSchema,
  GameMediaSchema,
  GamePPASchema,
  GameSchema,
  GameWeatherSchema,
  LivePlayByPlaySchema,
  PlaySchema,
  PlayStatSchema,
  PlayStatTypeSchema,
  PlayTypeSchema,
  PlayWPSchema,
  PlayerGamePPASchema,
  PlayerGameSchema,
  PlayerSchema,
  PlayerSearchResultSchema,
  PlayerSeasonPPASchema,
  PlayerSeasonStatSchema,
  PlayerUsageSchema,
  PortalPlayerSchema,
  PositionGroupRecruitingRatingSchema,
  PredictedPointsSchema,
  PregameWPSchema,
  RankingWeekSchema,
  RecruitSchema,
  ReturningProductionSchema,
  ScoreboardGameSchema,
  TeamEloRatingSchema,
  TeamGameSchema,
  TeamMatchupSchema,
  TeamPPASchema,
  TeamRecordSchema,
  TeamRecruitingRankSchema,
  TeamSPRatingSchema,
  TeamSRSRatingSchema,
  TeamSchema,
  TeamSeasonStatSchema,
  TeamTalentSchema,
  VenueSchema,
  WeekSchema,
} from './components'

export const contract = {
  getCalendar: oc
    .route({
      method: 'GET',
      path: '/calendar',
      tags: ['games'],
      summary: 'Season calendar',
      description: 'Get calendar of weeks by season',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(WeekSchema)),
  getCoaches: oc
    .route({
      method: 'GET',
      path: '/coaches',
      tags: ['coaches'],
      summary: 'Coaching records and history',
      description: 'Coaching history',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        firstName: v.optional(v.string()),
        lastName: v.optional(v.string()),
        team: v.optional(v.string()),
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1869 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1869),
          ),
        ),
        minYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1869 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1869),
          ),
        ),
        maxYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1869 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1869),
          ),
        ),
      }),
    )
    .output(v.array(CoachSchema)),
  getConferences: oc
    .route({
      method: 'GET',
      path: '/conferences',
      tags: ['conferences'],
      summary: 'Conferences',
      description: 'Get conference list',
      successDescription: 'successful operation',
    })
    .output(v.array(ConferenceSchema)),
  getDraftPicks: oc
    .route({
      method: 'GET',
      path: '/draft/picks',
      tags: ['draft'],
      summary: 'List of NFL Draft picks',
      description: 'List of NFL Draft picks',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        nflTeam: v.optional(v.string()),
        college: v.optional(v.string()),
        conference: v.optional(v.string()),
        position: v.optional(v.string()),
      }),
    )
    .output(v.array(DraftPickSchema)),
  getDraftPositions: oc
    .route({
      method: 'GET',
      path: '/draft/positions',
      tags: ['draft'],
      summary: 'List of NFL positions',
      description: 'List of NFL positions',
      successDescription: 'successful operation',
    })
    .output(v.array(DraftPositionSchema)),
  getDraftTeams: oc
    .route({
      method: 'GET',
      path: '/draft/teams',
      tags: ['draft'],
      summary: 'List of NFL teams',
      description: 'List of NFL teams',
      successDescription: 'successful operation',
    })
    .output(v.array(DraftTeamSchema)),
  getDrives: oc
    .route({
      method: 'GET',
      path: '/drives',
      tags: ['drives'],
      summary: 'Drive data and results',
      description: 'Get game drives',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        seasonType: v.optional(v.optional(v.string(), 'regular')),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2001),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        team: v.optional(v.string()),
        offense: v.optional(v.string()),
        defense: v.optional(v.string()),
        conference: v.optional(v.string()),
        offenseConference: v.optional(v.string()),
        defenseConference: v.optional(v.string()),
        classification: v.optional(v.string()),
      }),
    )
    .output(v.array(DriveSchema)),
  getGameBoxAdvanced: oc
    .route({
      method: 'GET',
      path: '/game/box/advanced',
      tags: ['games'],
      summary: 'Advanced box scores',
      description: 'Get advanced box score data',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        gameId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(BoxScoreSchema),
  getGames: oc
    .route({
      method: 'GET',
      path: '/games',
      tags: ['games'],
      summary: 'Games and results',
      description: 'Get game results',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        seasonType: v.optional(v.optional(v.string(), 'regular')),
        team: v.optional(v.string()),
        home: v.optional(v.string()),
        away: v.optional(v.string()),
        conference: v.optional(v.string()),
        division: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(GameSchema)),
  getGamesMedia: oc
    .route({
      method: 'GET',
      path: '/games/media',
      tags: ['games'],
      summary: 'Game media information and schedules',
      description: 'Game media information (TV, radio, etc)',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2001),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        seasonType: v.optional(v.string()),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        mediaType: v.optional(v.string()),
        classification: v.optional(v.string()),
      }),
    )
    .output(v.array(GameMediaSchema)),
  getGamesPlayers: oc
    .route({
      method: 'GET',
      path: '/games/players',
      tags: ['games'],
      summary: 'Player game stats',
      description: 'Player stats broken down by game',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2001),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        seasonType: v.optional(v.optional(v.string(), 'regular')),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        category: v.optional(v.string()),
        gameId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(PlayerGameSchema)),
  getGamesTeams: oc
    .route({
      method: 'GET',
      path: '/games/teams',
      tags: ['games'],
      summary: 'Team game stats',
      description: 'Team stats broken down by game',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2001),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        seasonType: v.optional(v.optional(v.string(), 'regular')),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        gameId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        classification: v.optional(v.string()),
      }),
    )
    .output(v.array(TeamGameSchema)),
  getGamesWeather: oc
    .route({
      method: 'GET',
      path: '/games/weather',
      tags: ['games'],
      summary: 'Game weather information (Patreon only)',
      description: 'Weather information for the hour of kickoff',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        gameId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        seasonType: v.optional(v.string()),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        classification: v.optional(v.string()),
      }),
    )
    .output(v.array(GameWeatherSchema)),
  getLines: oc
    .route({
      method: 'GET',
      path: '/lines',
      tags: ['betting'],
      summary: 'Betting lines',
      description: 'Closing betting lines',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        gameId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2013 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2013),
          ),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        seasonType: v.optional(v.optional(v.string(), 'regular')),
        team: v.optional(v.string()),
        home: v.optional(v.string()),
        away: v.optional(v.string()),
        conference: v.optional(v.string()),
      }),
    )
    .output(v.array(GameLinesSchema)),
  getLivePlays: oc
    .route({
      method: 'GET',
      path: '/live/plays',
      tags: ['plays'],
      summary: 'Live metrics and PBP (Patreon only)',
      description: 'Get live metrics and PBP',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(LivePlayByPlaySchema),
  getMetricsWp: oc
    .route({
      method: 'GET',
      path: '/metrics/wp',
      tags: ['metrics'],
      summary: 'Win probability chart data',
      description: 'Win probability data',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        gameId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PlayWPSchema)),
  getMetricsWpPregame: oc
    .route({
      method: 'GET',
      path: '/metrics/wp/pregame',
      tags: ['metrics'],
      summary: 'Pregame win probability data',
      description: 'Pregame win probabilities',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        team: v.optional(v.string()),
        seasonType: v.optional(v.string()),
      }),
    )
    .output(v.array(PregameWPSchema)),
  getPlayStatTypes: oc
    .route({
      method: 'GET',
      path: '/play/stat/types',
      tags: ['plays'],
      summary: 'Types of player play stats',
      description: 'Type of play stats',
      successDescription: 'successful operation',
    })
    .output(v.array(PlayStatTypeSchema)),
  getPlayStats: oc
    .route({
      method: 'GET',
      path: '/play/stats',
      tags: ['plays'],
      summary: 'Play stats by play',
      description: 'Gets player stats associated by play (limit 1000)',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2013 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2013),
          ),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        team: v.optional(v.string()),
        gameId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        athleteId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        statTypeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        seasonType: v.optional(v.string()),
        conference: v.optional(v.string()),
      }),
    )
    .output(v.array(PlayStatSchema)),
  getPlayTypes: oc
    .route({
      method: 'GET',
      path: '/play/types',
      tags: ['plays'],
      summary: 'Play types',
      description: 'Types of plays',
      successDescription: 'successful operation',
    })
    .output(v.array(PlayTypeSchema)),
  getPlayerPortal: oc
    .route({
      method: 'GET',
      path: '/player/portal',
      tags: ['players'],
      summary: 'Transfer portal by season',
      description: 'Transfer portal by season',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PortalPlayerSchema)),
  getPlayerReturning: oc
    .route({
      method: 'GET',
      path: '/player/returning',
      tags: ['players'],
      summary: 'Team returning production metrics',
      description: 'Returning production metrics',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2014 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2014),
          ),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
      }),
    )
    .output(v.array(ReturningProductionSchema)),
  getPlayerSearch: oc
    .route({
      method: 'GET',
      path: '/player/search',
      tags: ['players'],
      summary: 'Search for player information',
      description: 'Search for players',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        searchTerm: v.string(),
        position: v.optional(v.string()),
        team: v.optional(v.string()),
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
        ),
      }),
    )
    .output(v.array(PlayerSearchResultSchema)),
  getPlayerUsage: oc
    .route({
      method: 'GET',
      path: '/player/usage',
      tags: ['players'],
      summary: 'Player usage metrics broken down by season',
      description: 'Player usage metrics by season',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 2013 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(2013),
            ),
            '2022',
          ),
          v.metadata({ default: 2022 }),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        position: v.optional(v.string()),
        playerId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        excludeGarbageTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(PlayerUsageSchema)),
  getPlays: oc
    .route({
      method: 'GET',
      path: '/plays',
      tags: ['plays'],
      summary: 'Play by play data',
      description: 'Get play data and results',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        seasonType: v.optional(v.optional(v.string(), 'regular')),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2001),
        ),
        week: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(16),
        ),
        team: v.optional(v.string()),
        offense: v.optional(v.string()),
        defense: v.optional(v.string()),
        conference: v.optional(v.string()),
        offenseConference: v.optional(v.string()),
        defenseConference: v.optional(v.string()),
        playType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        classification: v.optional(v.string()),
      }),
    )
    .output(v.array(PlaySchema)),
  getPpaGames: oc
    .route({
      method: 'GET',
      path: '/ppa/games',
      tags: ['metrics'],
      summary: 'Team Predicated Points Added (PPA/EPA) by game',
      description: 'Predicted Points Added (PPA) by game',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2001),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        excludeGarbageTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        seasonType: v.optional(v.optional(v.string(), 'regular')),
      }),
    )
    .output(v.array(GamePPASchema)),
  getPpaPlayersGames: oc
    .route({
      method: 'GET',
      path: '/ppa/players/games',
      tags: ['metrics'],
      summary: 'Player Predicated Points Added (PPA/EPA) broken down by game',
      description: 'Predicted Points Added (PPA) by player game',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2013 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2013),
          ),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        team: v.optional(v.string()),
        position: v.optional(v.string()),
        playerId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        threshold: v.optional(v.string()),
        excludeGarbageTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        seasonType: v.optional(v.optional(v.string(), 'regular')),
      }),
    )
    .output(v.array(PlayerGamePPASchema)),
  getPpaPlayersSeason: oc
    .route({
      method: 'GET',
      path: '/ppa/players/season',
      tags: ['metrics'],
      summary: 'Player Predicated Points Added (PPA/EPA) broken down by season',
      description: 'Predicted Points Added (PPA) by player season',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2013 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2013),
          ),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        position: v.optional(v.string()),
        playerId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        threshold: v.optional(v.string()),
        excludeGarbageTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(PlayerSeasonPPASchema)),
  getPpaPredicted: oc
    .route({
      method: 'GET',
      path: '/ppa/predicted',
      tags: ['metrics'],
      summary: 'Predicted Points (i.e. Expected Points or EP)',
      description: 'Predicted Points',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        down: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        distance: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(99),
        ),
      }),
    )
    .output(v.array(PredictedPointsSchema)),
  getPpaTeams: oc
    .route({
      method: 'GET',
      path: '/ppa/teams',
      tags: ['metrics'],
      summary: 'Predicted Points Added (PPA/EPA) data by team',
      description: 'Predicted Points Added (PPA)',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        excludeGarbageTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(TeamPPASchema)),
  getRankings: oc
    .route({
      method: 'GET',
      path: '/rankings',
      tags: ['rankings'],
      summary: 'Historical polls and rankings',
      description: 'Poll rankings',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1936 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1936),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        seasonType: v.optional(v.optional(v.string(), 'regular')),
      }),
    )
    .output(v.array(RankingWeekSchema)),
  getRatingsElo: oc
    .route({
      method: 'GET',
      path: '/ratings/elo',
      tags: ['ratings'],
      summary: 'Historical Elo ratings',
      description: 'Elo rating data',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
      }),
    )
    .output(v.array(TeamEloRatingSchema)),
  getRatingsSp: oc
    .route({
      method: 'GET',
      path: '/ratings/sp',
      tags: ['ratings'],
      summary: 'Historical SP+ ratings',
      description: 'SP+ rating data',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1970 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1970),
          ),
        ),
        team: v.optional(v.string()),
      }),
    )
    .output(v.array(TeamSPRatingSchema)),
  getRatingsSpConferences: oc
    .route({
      method: 'GET',
      path: '/ratings/sp/conferences',
      tags: ['ratings'],
      summary: 'Historical SP+ ratings by conference',
      description: 'Get average SP+ historical rating data by conference',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1970 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1970),
          ),
        ),
        conference: v.optional(v.string()),
      }),
    )
    .output(v.array(ConferenceSPRatingSchema)),
  getRatingsSrs: oc
    .route({
      method: 'GET',
      path: '/ratings/srs',
      tags: ['ratings'],
      summary: 'Historical SRS ratings',
      description: 'SRS rating data (requires either a year or team specified)',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1897 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1897),
          ),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
      }),
    )
    .output(v.array(TeamSRSRatingSchema)),
  getRecords: oc
    .route({
      method: 'GET',
      path: '/records',
      tags: ['games'],
      summary: 'Team records',
      description: 'Get team records by year',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1869 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1869),
          ),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
      }),
    )
    .output(v.array(TeamRecordSchema)),
  getRecruitingGroups: oc
    .route({
      method: 'GET',
      path: '/recruiting/groups',
      tags: ['recruiting'],
      summary: 'Recruit position group ratings',
      description: 'Gets a list of aggregated statistics by team and position grouping',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        startYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2000),
          ),
        ),
        endYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2000),
          ),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
      }),
    )
    .output(v.array(PositionGroupRecruitingRatingSchema)),
  getRecruitingPlayers: oc
    .route({
      method: 'GET',
      path: '/recruiting/players',
      tags: ['recruiting'],
      summary: 'Player recruiting ratings and rankings',
      description:
        'Get player recruiting rankings and data. Requires either a year or team to be specified.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2000),
          ),
        ),
        classification: v.optional(v.optional(v.string(), 'HighSchool')),
        position: v.optional(v.string()),
        state: v.optional(v.string()),
        team: v.optional(v.string()),
      }),
    )
    .output(v.array(RecruitSchema)),
  getRecruitingTeams: oc
    .route({
      method: 'GET',
      path: '/recruiting/teams',
      tags: ['recruiting'],
      summary: 'Team recruiting rankings and ratings',
      description: 'Team recruiting rankings',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2000),
          ),
        ),
        team: v.optional(v.string()),
      }),
    )
    .output(v.array(TeamRecruitingRankSchema)),
  getRoster: oc
    .route({
      method: 'GET',
      path: '/roster',
      tags: ['teams'],
      summary: 'Team rosters',
      description: 'Roster data',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        team: v.optional(v.string()),
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2009 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2009),
          ),
        ),
      }),
    )
    .output(v.array(PlayerSchema)),
  getScoreboard: oc
    .route({
      method: 'GET',
      path: '/scoreboard',
      tags: ['games'],
      summary: 'Live game results (Patreon only)',
      description: 'Get live game results',
      successDescription: 'successful operation',
    })
    .input(v.object({ classification: v.optional(v.string()), conference: v.optional(v.string()) }))
    .output(v.array(ScoreboardGameSchema)),
  getStatsCategories: oc
    .route({
      method: 'GET',
      path: '/stats/categories',
      tags: ['stats'],
      summary: 'Team stat categories',
      description: 'Stat category list',
      successDescription: 'successful operation',
    })
    .output(v.array(v.string())),
  getStatsGameAdvanced: oc
    .route({
      method: 'GET',
      path: '/stats/game/advanced',
      tags: ['stats'],
      summary: 'Advanced team metrics by game',
      description: 'Advanced team game stats',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        team: v.optional(v.string()),
        opponent: v.optional(v.string()),
        excludeGarbageTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        seasonType: v.optional(v.string()),
      }),
    )
    .output(v.array(AdvancedGameStatSchema)),
  getStatsPlayerSeason: oc
    .route({
      method: 'GET',
      path: '/stats/player/season',
      tags: ['players'],
      summary: 'Player stats by season',
      description: 'Season player stats',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        startWeek: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        endWeek: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        seasonType: v.optional(v.string()),
        category: v.optional(v.string()),
      }),
    )
    .output(v.array(PlayerSeasonStatSchema)),
  getStatsSeason: oc
    .route({
      method: 'GET',
      path: '/stats/season',
      tags: ['stats'],
      summary: 'Team statistics by season',
      description: 'Team season stats',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        startWeek: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        endWeek: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
      }),
    )
    .output(v.array(TeamSeasonStatSchema)),
  getStatsSeasonAdvanced: oc
    .route({
      method: 'GET',
      path: '/stats/season/advanced',
      tags: ['stats'],
      summary: 'Advanced team metrics by season',
      description: 'Advanced team season stats',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
        ),
        team: v.optional(v.string()),
        excludeGarbageTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        startWeek: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        endWeek: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
      }),
    )
    .output(v.array(AdvancedSeasonStatSchema)),
  getTalent: oc
    .route({
      method: 'GET',
      path: '/talent',
      tags: ['teams'],
      summary: 'Team talent composite rankings',
      description: 'Team talent composite',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2015 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2015),
          ),
        ),
      }),
    )
    .output(v.array(TeamTalentSchema)),
  getTeams: oc
    .route({
      method: 'GET',
      path: '/teams',
      tags: ['teams'],
      summary: 'Team information',
      description: 'Get team information',
      successDescription: 'successful operation',
    })
    .input(v.object({ conference: v.optional(v.string()) }))
    .output(v.array(TeamSchema)),
  getTeamsFbs: oc
    .route({
      method: 'GET',
      path: '/teams/fbs',
      tags: ['teams'],
      summary: 'FBS team list',
      description: 'Information on major division teams',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1869 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1869),
          ),
        ),
      }),
    )
    .output(v.array(TeamSchema)),
  getTeamsMatchup: oc
    .route({
      method: 'GET',
      path: '/teams/matchup',
      tags: ['teams'],
      summary: 'Team matchup history',
      description: 'Matchup history',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        team1: v.string(),
        team2: v.string(),
        minYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1869 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1869),
          ),
        ),
        maxYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1869 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1869),
          ),
        ),
      }),
    )
    .output(TeamMatchupSchema),
  getVenues: oc
    .route({
      method: 'GET',
      path: '/venues',
      tags: ['venues'],
      summary: 'Arena and venue information',
      description: 'Venues',
      successDescription: 'successful operation',
    })
    .output(v.array(VenueSchema)),
}
