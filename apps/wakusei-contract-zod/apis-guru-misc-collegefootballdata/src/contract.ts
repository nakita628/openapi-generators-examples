import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(WeekSchema)),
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
      z.object({
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        team: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1869),
          )
          .exactOptional(),
        minYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1869),
          )
          .exactOptional(),
        maxYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1869),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(CoachSchema)),
  getConferences: oc
    .route({
      method: 'GET',
      path: '/conferences',
      tags: ['conferences'],
      summary: 'Conferences',
      description: 'Get conference list',
      successDescription: 'successful operation',
    })
    .output(z.array(ConferenceSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nflTeam: z.string().exactOptional(),
        college: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        position: z.string().exactOptional(),
      }),
    )
    .output(z.array(DraftPickSchema)),
  getDraftPositions: oc
    .route({
      method: 'GET',
      path: '/draft/positions',
      tags: ['draft'],
      summary: 'List of NFL positions',
      description: 'List of NFL positions',
      successDescription: 'successful operation',
    })
    .output(z.array(DraftPositionSchema)),
  getDraftTeams: oc
    .route({
      method: 'GET',
      path: '/draft/teams',
      tags: ['draft'],
      summary: 'List of NFL teams',
      description: 'List of NFL teams',
      successDescription: 'successful operation',
    })
    .output(z.array(DraftTeamSchema)),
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
      z.object({
        seasonType: z.string().default('regular').exactOptional(),
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        offense: z.string().exactOptional(),
        defense: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        offenseConference: z.string().exactOptional(),
        defenseConference: z.string().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    )
    .output(z.array(DriveSchema)),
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
      z.object({
        gameId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        home: z.string().exactOptional(),
        away: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        division: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(GameSchema)),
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
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        mediaType: z.string().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    )
    .output(z.array(GameMediaSchema)),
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
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        category: z.string().exactOptional(),
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PlayerGameSchema)),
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
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        classification: z.string().exactOptional(),
      }),
    )
    .output(z.array(TeamGameSchema)),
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
      z.object({
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    )
    .output(z.array(GameWeatherSchema)),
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
      z.object({
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2013),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        home: z.string().exactOptional(),
        away: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(GameLinesSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        gameId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(PlayWPSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        seasonType: z.string().exactOptional(),
      }),
    )
    .output(z.array(PregameWPSchema)),
  getPlayStatTypes: oc
    .route({
      method: 'GET',
      path: '/play/stat/types',
      tags: ['plays'],
      summary: 'Types of player play stats',
      description: 'Type of play stats',
      successDescription: 'successful operation',
    })
    .output(z.array(PlayStatTypeSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2013),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        athleteId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        statTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        seasonType: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlayStatSchema)),
  getPlayTypes: oc
    .route({
      method: 'GET',
      path: '/play/types',
      tags: ['plays'],
      summary: 'Play types',
      description: 'Types of plays',
      successDescription: 'successful operation',
    })
    .output(z.array(PlayTypeSchema)),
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
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(PortalPlayerSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2014),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(ReturningProductionSchema)),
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
      z.object({
        searchTerm: z.string(),
        position: z.string().exactOptional(),
        team: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PlayerSearchResultSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2013),
          )
          .default(2022),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        position: z.string().exactOptional(),
        playerId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(PlayerUsageSchema)),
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
      z.object({
        seasonType: z.string().default('regular').exactOptional(),
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        ),
        team: z.string().exactOptional(),
        offense: z.string().exactOptional(),
        defense: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        offenseConference: z.string().exactOptional(),
        defenseConference: z.string().exactOptional(),
        playType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        classification: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlaySchema)),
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
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
      }),
    )
    .output(z.array(GamePPASchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2013),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        position: z.string().exactOptional(),
        playerId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        threshold: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
      }),
    )
    .output(z.array(PlayerGamePPASchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2013),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        position: z.string().exactOptional(),
        playerId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        threshold: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(PlayerSeasonPPASchema)),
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
      z.object({
        down: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(4),
        ),
        distance: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(99),
        ),
      }),
    )
    .output(z.array(PredictedPointsSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TeamPPASchema)),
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
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1936),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
      }),
    )
    .output(z.array(RankingWeekSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(TeamEloRatingSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1970),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
      }),
    )
    .output(z.array(TeamSPRatingSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1970),
          )
          .exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(ConferenceSPRatingSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1897),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(TeamSRSRatingSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1869),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(TeamRecordSchema)),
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
      z.object({
        startYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        endYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(PositionGroupRecruitingRatingSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        classification: z.string().default('HighSchool').exactOptional(),
        position: z.string().exactOptional(),
        state: z.string().exactOptional(),
        team: z.string().exactOptional(),
      }),
    )
    .output(z.array(RecruitSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
      }),
    )
    .output(z.array(TeamRecruitingRankSchema)),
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
      z.object({
        team: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2009),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PlayerSchema)),
  getScoreboard: oc
    .route({
      method: 'GET',
      path: '/scoreboard',
      tags: ['games'],
      summary: 'Live game results (Patreon only)',
      description: 'Get live game results',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        classification: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(ScoreboardGameSchema)),
  getStatsCategories: oc
    .route({
      method: 'GET',
      path: '/stats/categories',
      tags: ['stats'],
      summary: 'Team stat categories',
      description: 'Stat category list',
      successDescription: 'successful operation',
    })
    .output(z.array(z.string())),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        opponent: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
        seasonType: z.string().exactOptional(),
      }),
    )
    .output(z.array(AdvancedGameStatSchema)),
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
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        startWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        endWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        seasonType: z.string().exactOptional(),
        category: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlayerSeasonStatSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        startWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        endWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TeamSeasonStatSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
        startWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        endWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AdvancedSeasonStatSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2015),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TeamTalentSchema)),
  getTeams: oc
    .route({
      method: 'GET',
      path: '/teams',
      tags: ['teams'],
      summary: 'Team information',
      description: 'Get team information',
      successDescription: 'successful operation',
    })
    .input(z.object({ conference: z.string().exactOptional() }))
    .output(z.array(TeamSchema)),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1869),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TeamSchema)),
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
      z.object({
        team1: z.string(),
        team2: z.string(),
        minYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1869),
          )
          .exactOptional(),
        maxYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1869),
          )
          .exactOptional(),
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
    .output(z.array(VenueSchema)),
}
