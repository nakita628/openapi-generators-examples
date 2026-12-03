import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(WeekSchema).array()),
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
      type({
        'firstName?': type('string'),
        'lastName?': type('string'),
        'team?': type('string'),
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
        'minYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
        'maxYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
      }),
    )
    .output(type(CoachSchema).array()),
  getConferences: oc
    .route({
      method: 'GET',
      path: '/conferences',
      tags: ['conferences'],
      summary: 'Conferences',
      description: 'Get conference list',
      successDescription: 'successful operation',
    })
    .output(type(ConferenceSchema).array()),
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
      type({
        'year?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'nflTeam?': type('string'),
        'college?': type('string'),
        'conference?': type('string'),
        'position?': type('string'),
      }),
    )
    .output(type(DraftPickSchema).array()),
  getDraftPositions: oc
    .route({
      method: 'GET',
      path: '/draft/positions',
      tags: ['draft'],
      summary: 'List of NFL positions',
      description: 'List of NFL positions',
      successDescription: 'successful operation',
    })
    .output(type(DraftPositionSchema).array()),
  getDraftTeams: oc
    .route({
      method: 'GET',
      path: '/draft/teams',
      tags: ['draft'],
      summary: 'List of NFL teams',
      description: 'List of NFL teams',
      successDescription: 'successful operation',
    })
    .output(type(DraftTeamSchema).array()),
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
      type({
        'seasonType?': type('string'),
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': type('string'),
        'offense?': type('string'),
        'defense?': type('string'),
        'conference?': type('string'),
        'offenseConference?': type('string'),
        'defenseConference?': type('string'),
        'classification?': type('string'),
      }),
    )
    .output(type(DriveSchema).array()),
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
      type({
        gameId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'seasonType?': type('string'),
        'team?': type('string'),
        'home?': type('string'),
        'away?': type('string'),
        'conference?': type('string'),
        'division?': type('string'),
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(GameSchema).array()),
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
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'seasonType?': type('string'),
        'team?': type('string'),
        'conference?': type('string'),
        'mediaType?': type('string'),
        'classification?': type('string'),
      }),
    )
    .output(type(GameMediaSchema).array()),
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
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'seasonType?': type('string'),
        'team?': type('string'),
        'conference?': type('string'),
        'category?': type('string'),
        'gameId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PlayerGameSchema).array()),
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
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'seasonType?': type('string'),
        'team?': type('string'),
        'conference?': type('string'),
        'gameId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'classification?': type('string'),
      }),
    )
    .output(type(TeamGameSchema).array()),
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
      type({
        'gameId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'seasonType?': type('string'),
        'team?': type('string'),
        'conference?': type('string'),
        'classification?': type('string'),
      }),
    )
    .output(type(GameWeatherSchema).array()),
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
      type({
        'gameId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2013'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'seasonType?': type('string'),
        'team?': type('string'),
        'home?': type('string'),
        'away?': type('string'),
        'conference?': type('string'),
      }),
    )
    .output(type(GameLinesSchema).array()),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        gameId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PlayWPSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': type('string'),
        'seasonType?': type('string'),
      }),
    )
    .output(type(PregameWPSchema).array()),
  getPlayStatTypes: oc
    .route({
      method: 'GET',
      path: '/play/stat/types',
      tags: ['plays'],
      summary: 'Types of player play stats',
      description: 'Type of play stats',
      successDescription: 'successful operation',
    })
    .output(type(PlayStatTypeSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2013'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': type('string'),
        'gameId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'athleteId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'statTypeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'seasonType?': type('string'),
        'conference?': type('string'),
      }),
    )
    .output(type(PlayStatSchema).array()),
  getPlayTypes: oc
    .route({
      method: 'GET',
      path: '/play/types',
      tags: ['plays'],
      summary: 'Play types',
      description: 'Types of plays',
      successDescription: 'successful operation',
    })
    .output(type(PlayTypeSchema).array()),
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
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PortalPlayerSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2014'),
        'team?': type('string'),
        'conference?': type('string'),
      }),
    )
    .output(type(ReturningProductionSchema).array()),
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
      type({
        searchTerm: type('string'),
        'position?': type('string'),
        'team?': type('string'),
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
      }),
    )
    .output(type(PlayerSearchResultSchema).array()),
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
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2013'),
        'team?': type('string'),
        'conference?': type('string'),
        'position?': type('string'),
        'playerId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(PlayerUsageSchema).array()),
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
      type({
        'seasonType?': type('string'),
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        week: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': type('string'),
        'offense?': type('string'),
        'defense?': type('string'),
        'conference?': type('string'),
        'offenseConference?': type('string'),
        'defenseConference?': type('string'),
        'playType?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'classification?': type('string'),
      }),
    )
    .output(type(PlaySchema).array()),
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
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': type('string'),
        'conference?': type('string'),
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'seasonType?': type('string'),
      }),
    )
    .output(type(GamePPASchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2013'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': type('string'),
        'position?': type('string'),
        'playerId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'threshold?': type('string'),
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'seasonType?': type('string'),
      }),
    )
    .output(type(PlayerGamePPASchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2013'),
        'team?': type('string'),
        'conference?': type('string'),
        'position?': type('string'),
        'playerId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'threshold?': type('string'),
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(PlayerSeasonPPASchema).array()),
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
      type({
        down: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        distance: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
      }),
    )
    .output(type(PredictedPointsSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'team?': type('string'),
        'conference?': type('string'),
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(TeamPPASchema).array()),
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
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1936'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'seasonType?': type('string'),
      }),
    )
    .output(type(RankingWeekSchema).array()),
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
      type({
        'year?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'week?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'team?': type('string'),
        'conference?': type('string'),
      }),
    )
    .output(type(TeamEloRatingSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1970'),
        'team?': type('string'),
      }),
    )
    .output(type(TeamSPRatingSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1970'),
        'conference?': type('string'),
      }),
    )
    .output(type(ConferenceSPRatingSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1897'),
        'team?': type('string'),
        'conference?': type('string'),
      }),
    )
    .output(type(TeamSRSRatingSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
        'team?': type('string'),
        'conference?': type('string'),
      }),
    )
    .output(type(TeamRecordSchema).array()),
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
      type({
        'startYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2000'),
        'endYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2000'),
        'team?': type('string'),
        'conference?': type('string'),
      }),
    )
    .output(type(PositionGroupRecruitingRatingSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2000'),
        'classification?': type('string'),
        'position?': type('string'),
        'state?': type('string'),
        'team?': type('string'),
      }),
    )
    .output(type(RecruitSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2000'),
        'team?': type('string'),
      }),
    )
    .output(type(TeamRecruitingRankSchema).array()),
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
      type({
        'team?': type('string'),
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2009'),
      }),
    )
    .output(type(PlayerSchema).array()),
  getScoreboard: oc
    .route({
      method: 'GET',
      path: '/scoreboard',
      tags: ['games'],
      summary: 'Live game results (Patreon only)',
      description: 'Get live game results',
      successDescription: 'successful operation',
    })
    .input(type({ 'classification?': type('string'), 'conference?': type('string') }))
    .output(type(ScoreboardGameSchema).array()),
  getStatsCategories: oc
    .route({
      method: 'GET',
      path: '/stats/categories',
      tags: ['stats'],
      summary: 'Team stat categories',
      description: 'Stat category list',
      successDescription: 'successful operation',
    })
    .output(type('string[]')),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': type('string'),
        'opponent?': type('string'),
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'seasonType?': type('string'),
      }),
    )
    .output(type(AdvancedGameStatSchema).array()),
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
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'team?': type('string'),
        'conference?': type('string'),
        'startWeek?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'endWeek?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'seasonType?': type('string'),
        'category?': type('string'),
      }),
    )
    .output(type(PlayerSeasonStatSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'team?': type('string'),
        'conference?': type('string'),
        'startWeek?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'endWeek?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
      }),
    )
    .output(type(TeamSeasonStatSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'team?': type('string'),
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'startWeek?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'endWeek?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
      }),
    )
    .output(type(AdvancedSeasonStatSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2015'),
      }),
    )
    .output(type(TeamTalentSchema).array()),
  getTeams: oc
    .route({
      method: 'GET',
      path: '/teams',
      tags: ['teams'],
      summary: 'Team information',
      description: 'Get team information',
      successDescription: 'successful operation',
    })
    .input(type({ 'conference?': type('string') }))
    .output(type(TeamSchema).array()),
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
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
      }),
    )
    .output(type(TeamSchema).array()),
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
      type({
        team1: type('string'),
        team2: type('string'),
        'minYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
        'maxYear?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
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
    .output(type(VenueSchema).array()),
}
