import * as v from 'valibot'

export const AdvancedGameStatSchema = v.partial(
  v.object({
    defense: v.partial(
      v.object({
        drives: v.pipe(v.number(), v.integer()),
        explosiveness: v.number(),
        lineYards: v.number(),
        lineYardsTotal: v.number(),
        openFieldYards: v.number(),
        openFieldYardsTotal: v.pipe(v.number(), v.integer()),
        passingDowns: v.partial(
          v.object({ explosiveness: v.number(), ppa: v.number(), successRate: v.number() }),
        ),
        passingPlays: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            successRate: v.number(),
            totalPPA: v.number(),
          }),
        ),
        plays: v.pipe(v.number(), v.integer()),
        powerSuccess: v.number(),
        ppa: v.number(),
        rushingPlays: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            successRate: v.number(),
            totalPPA: v.number(),
          }),
        ),
        secondLevelYards: v.number(),
        secondLevelYardsTotal: v.pipe(v.number(), v.integer()),
        standardDowns: v.partial(
          v.object({ explosiveness: v.number(), ppa: v.number(), successRate: v.number() }),
        ),
        stuffRate: v.number(),
        successRate: v.number(),
        totalPPA: v.number(),
      }),
    ),
    gameId: v.pipe(v.number(), v.integer()),
    offense: v.partial(
      v.object({
        drives: v.pipe(v.number(), v.integer()),
        explosiveness: v.number(),
        lineYards: v.number(),
        lineYardsTotal: v.number(),
        openFieldYards: v.number(),
        openFieldYardsTotal: v.pipe(v.number(), v.integer()),
        passingDowns: v.partial(
          v.object({ explosiveness: v.number(), ppa: v.number(), successRate: v.number() }),
        ),
        passingPlays: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            successRate: v.number(),
            totalPPA: v.number(),
          }),
        ),
        plays: v.pipe(v.number(), v.integer()),
        powerSuccess: v.number(),
        ppa: v.number(),
        rushingPlays: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            successRate: v.number(),
            totalPPA: v.number(),
          }),
        ),
        secondLevelYards: v.number(),
        secondLevelYardsTotal: v.pipe(v.number(), v.integer()),
        standardDowns: v.partial(
          v.object({ explosiveness: v.number(), ppa: v.number(), successRate: v.number() }),
        ),
        stuffRate: v.number(),
        successRate: v.number(),
        totalPPA: v.number(),
      }),
    ),
    opponent: v.string(),
    season: v.pipe(v.number(), v.integer()),
    team: v.string(),
    week: v.pipe(v.number(), v.integer()),
  }),
)

export type AdvancedGameStatSchema = v.InferOutput<typeof AdvancedGameStatSchema>

export const AdvancedSeasonStatSchema = v.partial(
  v.object({
    conference: v.string(),
    defense: v.partial(
      v.object({
        drives: v.pipe(v.number(), v.integer()),
        explosiveness: v.number(),
        fieldPosition: v.partial(
          v.object({ averagePredictedPoints: v.number(), averageStart: v.number() }),
        ),
        havoc: v.partial(v.object({ db: v.number(), frontSeven: v.number(), total: v.number() })),
        lineYards: v.number(),
        lineYardsTotal: v.number(),
        openFieldYards: v.number(),
        openFieldYardsTotal: v.pipe(v.number(), v.integer()),
        passingDowns: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            rate: v.number(),
            successRate: v.number(),
          }),
        ),
        passingPlays: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            rate: v.number(),
            successRate: v.number(),
            totalPPA: v.number(),
          }),
        ),
        plays: v.pipe(v.number(), v.integer()),
        pointsPerOpportunity: v.number(),
        powerSuccess: v.number(),
        ppa: v.number(),
        rushingPlays: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            rate: v.number(),
            successRate: v.number(),
            totalPPA: v.number(),
          }),
        ),
        secondLevelYards: v.number(),
        secondLevelYardsTotal: v.pipe(v.number(), v.integer()),
        standardDowns: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            rate: v.number(),
            successRate: v.number(),
          }),
        ),
        stuffRate: v.number(),
        successRate: v.number(),
        totalOpportunies: v.pipe(v.number(), v.integer()),
        totalPPA: v.number(),
      }),
    ),
    offense: v.partial(
      v.object({
        drives: v.pipe(v.number(), v.integer()),
        explosiveness: v.number(),
        fieldPosition: v.partial(
          v.object({ averagePredictedPoints: v.number(), averageStart: v.number() }),
        ),
        havoc: v.partial(v.object({ db: v.number(), frontSeven: v.number(), total: v.number() })),
        lineYards: v.number(),
        lineYardsTotal: v.number(),
        openFieldYards: v.number(),
        openFieldYardsTotal: v.pipe(v.number(), v.integer()),
        passingDowns: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            rate: v.number(),
            successRate: v.number(),
          }),
        ),
        passingPlays: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            rate: v.number(),
            successRate: v.number(),
            totalPPA: v.number(),
          }),
        ),
        plays: v.pipe(v.number(), v.integer()),
        pointsPerOpportunity: v.number(),
        powerSuccess: v.number(),
        ppa: v.number(),
        rushingPlays: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            rate: v.number(),
            successRate: v.number(),
            totalPPA: v.number(),
          }),
        ),
        secondLevelYards: v.number(),
        secondLevelYardsTotal: v.pipe(v.number(), v.integer()),
        standardDowns: v.partial(
          v.object({
            explosiveness: v.number(),
            ppa: v.number(),
            rate: v.number(),
            successRate: v.number(),
          }),
        ),
        stuffRate: v.number(),
        successRate: v.number(),
        totalOpportunies: v.pipe(v.number(), v.integer()),
        totalPPA: v.number(),
      }),
    ),
    season: v.pipe(v.number(), v.integer()),
    team: v.string(),
  }),
)

export type AdvancedSeasonStatSchema = v.InferOutput<typeof AdvancedSeasonStatSchema>

export const BoxScoreSchema = v.partial(
  v.object({
    players: v.partial(
      v.object({
        ppa: v.array(
          v.partial(
            v.object({
              average: v.partial(
                v.object({
                  passing: v.number(),
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  rushing: v.number(),
                  total: v.number(),
                }),
              ),
              cumulative: v.partial(
                v.object({
                  passing: v.number(),
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  rushing: v.number(),
                  total: v.number(),
                }),
              ),
              player: v.string(),
              position: v.string(),
              team: v.string(),
            }),
          ),
        ),
        usage: v.array(
          v.partial(
            v.object({
              passing: v.number(),
              player: v.string(),
              position: v.string(),
              quarter1: v.number(),
              quarter2: v.number(),
              quarter3: v.number(),
              quarter4: v.number(),
              rushing: v.number(),
              team: v.string(),
              total: v.number(),
            }),
          ),
        ),
      }),
    ),
    teams: v.partial(
      v.object({
        cumulativePpa: v.array(
          v.partial(
            v.object({
              overall: v.partial(
                v.object({
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  total: v.number(),
                }),
              ),
              passing: v.partial(
                v.object({
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  total: v.number(),
                }),
              ),
              plays: v.number(),
              rushing: v.partial(
                v.object({
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  total: v.number(),
                }),
              ),
              team: v.string(),
            }),
          ),
        ),
        explosiveness: v.array(
          v.partial(
            v.object({
              overall: v.partial(
                v.object({
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  total: v.number(),
                }),
              ),
              team: v.string(),
            }),
          ),
        ),
        fieldPosition: v.array(
          v.partial(
            v.object({
              averageStart: v.number(),
              averageStartingPredictedPoints: v.number(),
              team: v.string(),
            }),
          ),
        ),
        havoc: v.array(
          v.partial(
            v.object({
              db: v.number(),
              frontSeven: v.number(),
              team: v.string(),
              total: v.number(),
            }),
          ),
        ),
        ppa: v.array(
          v.partial(
            v.object({
              overall: v.partial(
                v.object({
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  total: v.number(),
                }),
              ),
              passing: v.partial(
                v.object({
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  total: v.number(),
                }),
              ),
              plays: v.number(),
              rushing: v.partial(
                v.object({
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  total: v.number(),
                }),
              ),
              team: v.string(),
            }),
          ),
        ),
        rushing: v.array(
          v.partial(
            v.object({
              lineYards: v.number(),
              lineYardsAverage: v.number(),
              openFieldYards: v.pipe(v.number(), v.integer()),
              openFieldYardsAverage: v.number(),
              powerSuccess: v.number(),
              secondLevelYards: v.pipe(v.number(), v.integer()),
              secondLevelYardsAverage: v.number(),
              stuffRate: v.number(),
              team: v.string(),
            }),
          ),
        ),
        scoringOpportunities: v.array(
          v.partial(
            v.object({
              opportunities: v.pipe(v.number(), v.integer()),
              points: v.pipe(v.number(), v.integer()),
              pointsPerOpportunity: v.number(),
              team: v.string(),
            }),
          ),
        ),
        successRates: v.array(
          v.partial(
            v.object({
              overall: v.partial(
                v.object({
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  total: v.number(),
                }),
              ),
              passingDowns: v.partial(
                v.object({
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  total: v.number(),
                }),
              ),
              standardDowns: v.partial(
                v.object({
                  quarter1: v.number(),
                  quarter2: v.number(),
                  quarter3: v.number(),
                  quarter4: v.number(),
                  total: v.number(),
                }),
              ),
              team: v.string(),
            }),
          ),
        ),
      }),
    ),
  }),
)

export type BoxScoreSchema = v.InferOutput<typeof BoxScoreSchema>

export const CoachSchema = v.partial(
  v.object({
    first_name: v.string(),
    hire_date: v.string(),
    last_name: v.string(),
    seasons: v.array(
      v.partial(
        v.object({
          games: v.pipe(v.number(), v.integer()),
          losses: v.pipe(v.number(), v.integer()),
          postseason_rank: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Final ranking in the AP poll'),
          ),
          preseason_rank: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Rank in the AP preseason poll'),
          ),
          school: v.string(),
          sp_defense: v.pipe(v.number(), v.description('Final SP+ defensive rating')),
          sp_offense: v.pipe(v.number(), v.description('Final SP+ offensive rating')),
          sp_overall: v.pipe(v.number(), v.description('Final overall SP+ rating')),
          srs: v.pipe(v.number(), v.description('Final SRS rankings')),
          ties: v.pipe(v.number(), v.integer()),
          wins: v.pipe(v.number(), v.integer()),
          year: v.string(),
        }),
      ),
    ),
  }),
)

export type CoachSchema = v.InferOutput<typeof CoachSchema>

export const ConferenceSchema = v.partial(
  v.object({
    abbreviation: v.string(),
    classification: v.string(),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    short_name: v.string(),
  }),
)

export type ConferenceSchema = v.InferOutput<typeof ConferenceSchema>

export const ConferenceSPRatingSchema = v.partial(
  v.object({
    conference: v.string(),
    defense: v.partial(
      v.object({
        explosiveness: v.number(),
        havoc: v.partial(v.object({ db: v.number(), frontSeven: v.number(), total: v.number() })),
        pasing: v.number(),
        passingDowns: v.number(),
        rating: v.number(),
        rushing: v.number(),
        standardDowns: v.number(),
        success: v.number(),
      }),
    ),
    offense: v.partial(
      v.object({
        explosiveness: v.number(),
        pace: v.number(),
        passing: v.number(),
        passingDowns: v.number(),
        rating: v.number(),
        runRate: v.number(),
        rushing: v.number(),
        standardDowns: v.number(),
        success: v.number(),
      }),
    ),
    rating: v.number(),
    secondOrderWins: v.number(),
    sos: v.number(),
    specialTeams: v.partial(v.object({ rating: v.number() })),
    year: v.pipe(v.number(), v.integer()),
  }),
)

export type ConferenceSPRatingSchema = v.InferOutput<typeof ConferenceSPRatingSchema>

export const DraftPickSchema = v.partial(
  v.object({
    collegeAthleteId: v.pipe(v.number(), v.integer()),
    collegeConference: v.string(),
    collegeId: v.pipe(v.number(), v.integer()),
    collegeTeam: v.string(),
    height: v.pipe(v.number(), v.integer()),
    hometownInfo: v.partial(
      v.object({
        city: v.string(),
        country: v.string(),
        countryFips: v.pipe(v.number(), v.integer()),
        latitude: v.number(),
        longitude: v.number(),
        state: v.string(),
      }),
    ),
    name: v.string(),
    nflAthleteId: v.pipe(v.number(), v.integer()),
    nflTeam: v.string(),
    overall: v.pipe(v.number(), v.integer()),
    pick: v.pipe(v.number(), v.integer()),
    position: v.string(),
    preDraftGrade: v.pipe(v.number(), v.integer()),
    preDraftPositionRanking: v.pipe(v.number(), v.integer()),
    preDraftRanking: v.pipe(v.number(), v.integer()),
    round: v.pipe(v.number(), v.integer()),
    weight: v.pipe(v.number(), v.integer()),
    year: v.pipe(v.number(), v.integer()),
  }),
)

export type DraftPickSchema = v.InferOutput<typeof DraftPickSchema>

export const DraftPositionSchema = v.partial(
  v.object({ abbreviation: v.string(), name: v.string() }),
)

export type DraftPositionSchema = v.InferOutput<typeof DraftPositionSchema>

export const DraftTeamSchema = v.partial(
  v.object({
    displayName: v.string(),
    location: v.string(),
    logo: v.string(),
    nickname: v.string(),
  }),
)

export type DraftTeamSchema = v.InferOutput<typeof DraftTeamSchema>

export const DriveSchema = v.partial(
  v.object({
    defense: v.string(),
    defense_conference: v.string(),
    drive_number: v.pipe(v.number(), v.integer()),
    drive_result: v.string(),
    end_defense_score: v.pipe(v.number(), v.integer()),
    end_offense_score: v.pipe(v.number(), v.integer()),
    end_period: v.pipe(v.number(), v.integer()),
    end_time: v.partial(
      v.object({
        minutes: v.pipe(v.number(), v.integer()),
        seconds: v.pipe(v.number(), v.integer()),
      }),
    ),
    end_yardline: v.pipe(v.number(), v.integer()),
    end_yards_to_goal: v.pipe(v.number(), v.integer()),
    game_id: v.pipe(v.number(), v.integer()),
    id: v.pipe(v.number(), v.integer()),
    is_home_offense: v.boolean(),
    offense: v.string(),
    offense_conference: v.string(),
    plays: v.pipe(v.number(), v.integer()),
    scoring: v.boolean(),
    start_defense_score: v.pipe(v.number(), v.integer()),
    start_offense_score: v.pipe(v.number(), v.integer()),
    start_period: v.pipe(v.number(), v.integer()),
    start_time: v.partial(
      v.object({
        minutes: v.pipe(v.number(), v.integer()),
        seconds: v.pipe(v.number(), v.integer()),
      }),
    ),
    start_yardline: v.pipe(v.number(), v.integer()),
    start_yards_to_goal: v.pipe(v.number(), v.integer()),
    yards: v.pipe(v.number(), v.integer()),
  }),
)

export type DriveSchema = v.InferOutput<typeof DriveSchema>

export const GameSchema = v.partial(
  v.object({
    attendance: v.pipe(v.number(), v.integer()),
    away_conference: v.string(),
    away_division: v.string(),
    away_id: v.pipe(v.number(), v.integer()),
    away_line_scores: v.array(v.pipe(v.number(), v.integer())),
    away_points: v.pipe(v.number(), v.integer()),
    away_post_win_prob: v.number(),
    away_postgame_elo: v.pipe(v.number(), v.integer()),
    away_pregame_elo: v.pipe(v.number(), v.integer()),
    away_team: v.string(),
    completed: v.boolean(),
    conference_game: v.boolean(),
    excitement_index: v.number(),
    highlights: v.string(),
    home_conference: v.string(),
    home_division: v.string(),
    home_id: v.pipe(v.number(), v.integer()),
    home_line_scores: v.array(v.pipe(v.number(), v.integer())),
    home_points: v.pipe(v.number(), v.integer()),
    home_post_win_prob: v.number(),
    home_postgame_elo: v.pipe(v.number(), v.integer()),
    home_pregame_elo: v.pipe(v.number(), v.integer()),
    home_team: v.string(),
    id: v.pipe(v.number(), v.integer()),
    neutral_site: v.boolean(),
    notes: v.string(),
    season: v.pipe(v.number(), v.integer()),
    season_type: v.string(),
    start_date: v.string(),
    start_time_tbd: v.boolean(),
    venue: v.string(),
    venue_id: v.pipe(v.number(), v.integer()),
    week: v.pipe(v.number(), v.integer()),
  }),
)

export type GameSchema = v.InferOutput<typeof GameSchema>

export const GameLinesSchema = v.partial(
  v.object({
    awayConference: v.string(),
    awayScore: v.pipe(v.number(), v.integer()),
    awayTeam: v.string(),
    homeConference: v.string(),
    homeScore: v.pipe(v.number(), v.integer()),
    homeTeam: v.string(),
    id: v.pipe(v.number(), v.integer()),
    lines: v.array(
      v.partial(
        v.object({
          awayMoneyline: v.number(),
          formattedSpread: v.string(),
          homeMoneyline: v.number(),
          overUnder: v.number(),
          overUnderOpen: v.number(),
          provider: v.string(),
          spread: v.number(),
          spreadOpen: v.number(),
        }),
      ),
    ),
    season: v.pipe(v.number(), v.integer()),
    seasonType: v.string(),
    startDate: v.string(),
    week: v.pipe(v.number(), v.integer()),
  }),
)

export type GameLinesSchema = v.InferOutput<typeof GameLinesSchema>

export const GameMediaSchema = v.partial(
  v.object({
    awayConference: v.string(),
    awayTeam: v.string(),
    homeConference: v.string(),
    homeTeam: v.string(),
    id: v.pipe(v.number(), v.integer()),
    isStartTimeTBD: v.boolean(),
    mediaType: v.string(),
    outlet: v.string(),
    season: v.pipe(v.number(), v.integer()),
    seasonType: v.string(),
    startTime: v.string(),
    week: v.pipe(v.number(), v.integer()),
  }),
)

export type GameMediaSchema = v.InferOutput<typeof GameMediaSchema>

export const GamePPASchema = v.partial(
  v.object({
    conference: v.string(),
    defense: v.partial(
      v.object({
        firstDown: v.number(),
        overall: v.number(),
        passing: v.number(),
        rushing: v.number(),
        secondDown: v.number(),
        thirdDown: v.number(),
      }),
    ),
    gameId: v.pipe(v.number(), v.integer()),
    offense: v.partial(
      v.object({
        firstDown: v.number(),
        overall: v.number(),
        passing: v.number(),
        rushing: v.number(),
        secondDown: v.number(),
        thirdDown: v.number(),
      }),
    ),
    opponent: v.string(),
    season: v.pipe(v.number(), v.integer()),
    team: v.string(),
    week: v.pipe(v.number(), v.integer()),
  }),
)

export type GamePPASchema = v.InferOutput<typeof GamePPASchema>

export const GameWeatherSchema = v.partial(
  v.object({
    awayConference: v.string(),
    awayTeam: v.string(),
    dewPoint: v.number(),
    gameIndoors: v.boolean(),
    homeConference: v.string(),
    homeTeam: v.string(),
    humidity: v.number(),
    id: v.pipe(v.number(), v.integer()),
    precipitation: v.number(),
    pressure: v.number(),
    season: v.pipe(v.number(), v.integer()),
    seasonType: v.string(),
    snowfall: v.number(),
    startTime: v.string(),
    temperature: v.number(),
    venue: v.string(),
    venueId: v.pipe(v.number(), v.integer()),
    weatherCondition: v.string(),
    weatherConditionCode: v.pipe(v.number(), v.integer()),
    week: v.pipe(v.number(), v.integer()),
    windDirection: v.number(),
    windSpeed: v.number(),
  }),
)

export type GameWeatherSchema = v.InferOutput<typeof GameWeatherSchema>

export const LivePlayByPlaySchema = v.partial(
  v.object({
    clock: v.string(),
    distance: v.pipe(v.number(), v.integer()),
    down: v.pipe(v.number(), v.integer()),
    drives: v.array(
      v.partial(
        v.object({
          defense: v.string(),
          defenseId: v.pipe(v.number(), v.integer()),
          duration: v.string(),
          endClock: v.string(),
          endPeriod: v.pipe(v.number(), v.integer()),
          endYardsToGoal: v.pipe(v.number(), v.integer()),
          id: v.pipe(v.number(), v.integer()),
          offense: v.string(),
          offenseId: v.pipe(v.number(), v.integer()),
          playCount: v.pipe(v.number(), v.integer()),
          plays: v.array(
            v.partial(
              v.object({
                awayScore: v.pipe(v.number(), v.integer()),
                clock: v.string(),
                distance: v.pipe(v.number(), v.integer()),
                down: v.pipe(v.number(), v.integer()),
                downType: v.string(),
                epa: v.number(),
                garbageTime: v.boolean(),
                homeScore: v.pipe(v.number(), v.integer()),
                id: v.pipe(v.number(), v.integer()),
                period: v.pipe(v.number(), v.integer()),
                playText: v.string(),
                playType: v.string(),
                playTypeId: v.pipe(v.number(), v.integer()),
                rushPass: v.string(),
                success: v.boolean(),
                team: v.string(),
                teamId: v.pipe(v.number(), v.integer()),
                wallclock: v.string(),
                yardsGained: v.pipe(v.number(), v.integer()),
                yardsToGoal: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          scoringOpportunity: v.boolean(),
          startClock: v.string(),
          startPeriod: v.pipe(v.number(), v.integer()),
          startYardsToGoal: v.pipe(v.number(), v.integer()),
          yards: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    id: v.pipe(v.number(), v.integer()),
    period: v.pipe(v.number(), v.integer()),
    possession: v.string(),
    status: v.string(),
    teams: v.array(
      v.partial(
        v.object({
          drives: v.pipe(v.number(), v.integer()),
          epaPerPass: v.number(),
          epaPerPlay: v.number(),
          epaPerRush: v.number(),
          explosiveness: v.number(),
          homeAway: v.string(),
          lineYards: v.pipe(v.number(), v.integer()),
          lineYardsPerRush: v.number(),
          openFieldYards: v.pipe(v.number(), v.integer()),
          openFieldYardsPerRush: v.number(),
          passingDownSuccessRate: v.number(),
          passingEpa: v.number(),
          plays: v.pipe(v.number(), v.integer()),
          points: v.pipe(v.number(), v.integer()),
          pointsPerOpportunity: v.number(),
          rushingEpa: v.number(),
          scoringOpportunities: v.pipe(v.number(), v.integer()),
          secondLevelYards: v.pipe(v.number(), v.integer()),
          secondLevelYardsPerRush: v.number(),
          standardDownSuccessRate: v.number(),
          successRate: v.number(),
          team: v.string(),
          teamId: v.pipe(v.number(), v.integer()),
          totalEpa: v.number(),
        }),
      ),
    ),
    yardsToGoal: v.pipe(v.number(), v.integer()),
  }),
)

export type LivePlayByPlaySchema = v.InferOutput<typeof LivePlayByPlaySchema>

export const PlaySchema = v.partial(
  v.object({
    away: v.string(),
    clock: v.partial(
      v.object({
        minutes: v.pipe(v.number(), v.integer()),
        seconds: v.pipe(v.number(), v.integer()),
      }),
    ),
    defense: v.string(),
    defense_conference: v.string(),
    defense_score: v.pipe(v.number(), v.integer()),
    defense_timeouts: v.pipe(v.number(), v.integer()),
    distance: v.pipe(v.number(), v.integer()),
    down: v.pipe(v.number(), v.integer()),
    drive_id: v.pipe(v.number(), v.integer()),
    drive_number: v.pipe(v.number(), v.integer()),
    game_id: v.pipe(v.number(), v.integer()),
    home: v.string(),
    id: v.pipe(v.number(), v.integer()),
    offense: v.string(),
    offense_conference: v.string(),
    offense_score: v.pipe(v.number(), v.integer()),
    offense_timeouts: v.pipe(v.number(), v.integer()),
    period: v.pipe(v.number(), v.integer()),
    play_number: v.pipe(v.number(), v.integer()),
    play_text: v.string(),
    play_type: v.string(),
    ppa: v.number(),
    scoring: v.boolean(),
    wallclock: v.string(),
    yard_line: v.pipe(v.number(), v.integer()),
    yards_gained: v.pipe(v.number(), v.integer()),
    yards_to_goal: v.pipe(v.number(), v.integer()),
  }),
)

export type PlaySchema = v.InferOutput<typeof PlaySchema>

export const PlayStatSchema = v.partial(
  v.object({
    athleteId: v.pipe(v.number(), v.integer()),
    athleteName: v.string(),
    clock: v.partial(
      v.object({
        minutes: v.pipe(v.number(), v.integer()),
        seconds: v.pipe(v.number(), v.integer()),
      }),
    ),
    conference: v.string(),
    distance: v.pipe(v.number(), v.integer()),
    down: v.pipe(v.number(), v.integer()),
    driveId: v.pipe(v.number(), v.integer()),
    gameId: v.pipe(v.number(), v.integer()),
    opponent: v.string(),
    opponentScore: v.pipe(v.number(), v.integer()),
    period: v.pipe(v.number(), v.integer()),
    playId: v.pipe(v.number(), v.integer()),
    season: v.pipe(v.number(), v.integer()),
    stat: v.pipe(v.number(), v.integer()),
    statType: v.string(),
    team: v.string(),
    teamScore: v.pipe(v.number(), v.integer()),
    week: v.pipe(v.number(), v.integer()),
    yardsToGoal: v.pipe(v.number(), v.integer()),
  }),
)

export type PlayStatSchema = v.InferOutput<typeof PlayStatSchema>

export const PlayStatTypeSchema = v.partial(
  v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }),
)

export type PlayStatTypeSchema = v.InferOutput<typeof PlayStatTypeSchema>

export const PlayTypeSchema = v.partial(
  v.object({ abbreviation: v.string(), id: v.pipe(v.number(), v.integer()), text: v.string() }),
)

export type PlayTypeSchema = v.InferOutput<typeof PlayTypeSchema>

export const PlayWPSchema = v.partial(
  v.object({
    away: v.string(),
    awayId: v.pipe(v.number(), v.integer()),
    awayScore: v.pipe(v.number(), v.integer()),
    distance: v.pipe(v.number(), v.integer()),
    down: v.pipe(v.number(), v.integer()),
    gamesId: v.pipe(v.number(), v.integer()),
    home: v.string(),
    homeBall: v.boolean(),
    homeId: v.pipe(v.number(), v.integer()),
    homeScore: v.pipe(v.number(), v.integer()),
    homeWinProb: v.number(),
    playId: v.pipe(v.number(), v.integer()),
    playNumber: v.pipe(v.number(), v.integer()),
    playText: v.string(),
    spread: v.number(),
    timeRemaining: v.pipe(v.number(), v.integer()),
    yardLine: v.pipe(v.number(), v.integer()),
  }),
)

export type PlayWPSchema = v.InferOutput<typeof PlayWPSchema>

export const PlayerSchema = v.partial(
  v.object({
    first_name: v.string(),
    height: v.pipe(v.number(), v.integer()),
    home_city: v.string(),
    home_country: v.string(),
    home_county_fips: v.string(),
    home_latitude: v.number(),
    home_longitude: v.number(),
    home_state: v.string(),
    id: v.pipe(v.number(), v.integer()),
    jersey: v.pipe(v.number(), v.integer()),
    last_name: v.string(),
    position: v.string(),
    recruit_ids: v.array(v.pipe(v.number(), v.integer())),
    team: v.string(),
    weight: v.pipe(v.number(), v.integer()),
    year: v.pipe(v.number(), v.integer()),
  }),
)

export type PlayerSchema = v.InferOutput<typeof PlayerSchema>

export const PlayerGameSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    teams: v.array(
      v.partial(
        v.object({
          categories: v.array(
            v.partial(
              v.object({
                name: v.string(),
                types: v.array(
                  v.partial(
                    v.object({
                      athletes: v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.number(), v.integer()),
                            name: v.string(),
                            stat: v.string(),
                          }),
                        ),
                      ),
                      name: v.string(),
                    }),
                  ),
                ),
              }),
            ),
          ),
          homeAway: v.boolean(),
          points: v.pipe(v.number(), v.integer()),
          school: v.partial(v.object({ conference: v.string(), name: v.string() })),
        }),
      ),
    ),
  }),
)

export type PlayerGameSchema = v.InferOutput<typeof PlayerGameSchema>

export const PlayerGamePPASchema = v.partial(
  v.object({
    averagePPA: v.partial(v.object({ all: v.number(), pass: v.number(), rush: v.number() })),
    name: v.string(),
    opponent: v.string(),
    position: v.string(),
    season: v.pipe(v.number(), v.integer()),
    team: v.string(),
    week: v.pipe(v.number(), v.integer()),
  }),
)

export type PlayerGamePPASchema = v.InferOutput<typeof PlayerGamePPASchema>

export const PlayerSearchResultSchema = v.partial(
  v.object({
    firstName: v.string(),
    height: v.pipe(v.number(), v.integer()),
    hometown: v.string(),
    id: v.pipe(v.number(), v.integer()),
    jersey: v.pipe(v.number(), v.integer()),
    lastName: v.string(),
    name: v.string(),
    position: v.string(),
    team: v.string(),
    teamColor: v.string(),
    teamColorSecondary: v.string(),
    weight: v.pipe(v.number(), v.integer()),
  }),
)

export type PlayerSearchResultSchema = v.InferOutput<typeof PlayerSearchResultSchema>

export const PlayerSeasonPPASchema = v.partial(
  v.object({
    averagePPA: v.partial(
      v.object({
        all: v.number(),
        firstDown: v.number(),
        pass: v.number(),
        passingDowns: v.number(),
        rush: v.number(),
        secondDown: v.number(),
        standardDowns: v.number(),
        thirdDown: v.number(),
      }),
    ),
    conference: v.string(),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    position: v.string(),
    season: v.pipe(v.number(), v.integer()),
    team: v.string(),
    totalPPA: v.partial(
      v.object({
        all: v.number(),
        firstDown: v.number(),
        pass: v.number(),
        passingDowns: v.number(),
        rush: v.number(),
        secondDown: v.number(),
        standardDowns: v.number(),
        thirdDown: v.number(),
      }),
    ),
  }),
)

export type PlayerSeasonPPASchema = v.InferOutput<typeof PlayerSeasonPPASchema>

export const PlayerSeasonStatSchema = v.partial(
  v.object({
    category: v.string(),
    conference: v.string(),
    player: v.string(),
    playerId: v.pipe(v.number(), v.integer()),
    season: v.pipe(v.number(), v.integer()),
    stat: v.number(),
    statType: v.string(),
    team: v.string(),
  }),
)

export type PlayerSeasonStatSchema = v.InferOutput<typeof PlayerSeasonStatSchema>

export const PlayerUsageSchema = v.partial(
  v.object({
    conference: v.string(),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    position: v.string(),
    season: v.pipe(v.number(), v.integer()),
    team: v.string(),
    usage: v.partial(
      v.object({
        firstDown: v.number(),
        overall: v.number(),
        pass: v.number(),
        passingDowns: v.number(),
        rush: v.number(),
        secondDown: v.number(),
        standardDowns: v.number(),
        thirdDown: v.number(),
      }),
    ),
  }),
)

export type PlayerUsageSchema = v.InferOutput<typeof PlayerUsageSchema>

export const PortalPlayerSchema = v.partial(
  v.object({
    destination: v.string(),
    eligibility: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    origin: v.string(),
    position: v.string(),
    rating: v.number(),
    season: v.pipe(v.number(), v.integer()),
    stars: v.pipe(v.number(), v.integer()),
    transferDate: v.string(),
  }),
)

export type PortalPlayerSchema = v.InferOutput<typeof PortalPlayerSchema>

export const PositionGroupRecruitingRatingSchema = v.partial(
  v.object({
    averageRating: v.number(),
    averageStars: v.number(),
    commits: v.number(),
    conference: v.string(),
    positionGroup: v.string(),
    team: v.string(),
    totalRating: v.number(),
  }),
)

export type PositionGroupRecruitingRatingSchema = v.InferOutput<
  typeof PositionGroupRecruitingRatingSchema
>

export const PredictedPointsSchema = v.partial(
  v.object({ predictedPoints: v.number(), yardLine: v.pipe(v.number(), v.integer()) }),
)

export type PredictedPointsSchema = v.InferOutput<typeof PredictedPointsSchema>

export const PregameWPSchema = v.partial(
  v.object({
    awayTeam: v.string(),
    gameId: v.pipe(v.number(), v.integer()),
    homeTeam: v.string(),
    homeWinProb: v.number(),
    season: v.pipe(v.number(), v.integer()),
    seasonType: v.string(),
    spread: v.number(),
    week: v.pipe(v.number(), v.integer()),
  }),
)

export type PregameWPSchema = v.InferOutput<typeof PregameWPSchema>

export const RankingWeekSchema = v.partial(
  v.object({
    polls: v.array(
      v.partial(
        v.object({
          poll: v.string(),
          ranks: v.array(
            v.partial(
              v.object({
                conference: v.string(),
                firstPlaceVotes: v.pipe(v.number(), v.integer()),
                points: v.pipe(v.number(), v.integer()),
                rank: v.pipe(v.number(), v.integer()),
                school: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
    season: v.pipe(v.number(), v.integer()),
    seasonType: v.string(),
    week: v.pipe(v.number(), v.integer()),
  }),
)

export type RankingWeekSchema = v.InferOutput<typeof RankingWeekSchema>

export const RecruitSchema = v.partial(
  v.object({
    athleteId: v.pipe(v.number(), v.integer()),
    city: v.string(),
    committedTo: v.string(),
    country: v.string(),
    height: v.number(),
    hometownInfo: v.partial(
      v.object({ countyFips: v.string(), latitude: v.number(), longitude: v.number() }),
    ),
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    position: v.string(),
    ranking: v.pipe(v.number(), v.integer()),
    rating: v.number(),
    recruitType: v.string(),
    school: v.string(),
    stars: v.pipe(v.number(), v.integer()),
    stateProvince: v.string(),
    weight: v.pipe(v.number(), v.integer()),
    year: v.pipe(v.number(), v.integer()),
  }),
)

export type RecruitSchema = v.InferOutput<typeof RecruitSchema>

export const ReturningProductionSchema = v.partial(
  v.object({
    conference: v.string(),
    passingUsage: v.number(),
    percentPPA: v.number(),
    percentPassingPPA: v.number(),
    percentReceivingPPA: v.number(),
    percentRushingPPA: v.number(),
    receivingUsage: v.number(),
    rushingUsage: v.number(),
    season: v.pipe(v.number(), v.integer()),
    team: v.string(),
    totalPPA: v.number(),
    totalPassingPPA: v.number(),
    totalReceivingPPA: v.number(),
    totalRushingPPA: v.number(),
    usage: v.number(),
  }),
)

export type ReturningProductionSchema = v.InferOutput<typeof ReturningProductionSchema>

export const ScoreboardGameSchema = v.partial(
  v.object({
    awayTeam: v.partial(
      v.object({
        classification: v.string(),
        conference: v.string(),
        id: v.pipe(v.number(), v.integer()),
        name: v.string(),
        points: v.pipe(v.number(), v.integer()),
      }),
    ),
    betting: v.partial(
      v.object({
        awayMoneyline: v.pipe(v.number(), v.integer()),
        homeMoneyline: v.pipe(v.number(), v.integer()),
        overUnder: v.number(),
        spread: v.number(),
      }),
    ),
    clock: v.string(),
    conferenceGame: v.boolean(),
    homeTeam: v.partial(
      v.object({
        classification: v.string(),
        conference: v.string(),
        id: v.pipe(v.number(), v.integer()),
        name: v.string(),
        points: v.pipe(v.number(), v.integer()),
      }),
    ),
    id: v.pipe(v.number(), v.integer()),
    neutralSite: v.boolean(),
    period: v.pipe(v.number(), v.integer()),
    possession: v.string(),
    situation: v.string(),
    startDate: v.string(),
    startTimeTBD: v.boolean(),
    status: v.string(),
    tv: v.string(),
    venue: v.partial(v.object({ city: v.string(), name: v.string(), state: v.string() })),
    weather: v.partial(
      v.object({
        description: v.string(),
        temperature: v.number(),
        windDirection: v.number(),
        windSpeed: v.number(),
      }),
    ),
  }),
)

export type ScoreboardGameSchema = v.InferOutput<typeof ScoreboardGameSchema>

export const TeamSchema = v.partial(
  v.object({
    abbreviation: v.string(),
    alt_color: v.string(),
    alt_name_1: v.string(),
    alt_name_2: v.string(),
    alt_name_3: v.string(),
    classification: v.string(),
    color: v.string(),
    conference: v.string(),
    division: v.string(),
    id: v.pipe(v.number(), v.integer()),
    location: v.partial(
      v.object({
        capacity: v.number(),
        city: v.string(),
        country_code: v.string(),
        dome: v.boolean(),
        elevation: v.number(),
        grass: v.boolean(),
        latitude: v.number(),
        longitude: v.number(),
        name: v.string(),
        state: v.string(),
        timezone: v.string(),
        venue_id: v.pipe(v.number(), v.integer()),
        year_constructed: v.number(),
        zip: v.string(),
      }),
    ),
    logos: v.array(v.string()),
    mascot: v.string(),
    school: v.string(),
    twitter: v.string(),
  }),
)

export type TeamSchema = v.InferOutput<typeof TeamSchema>

export const TeamEloRatingSchema = v.partial(
  v.object({
    conference: v.string(),
    elo: v.number(),
    team: v.string(),
    year: v.pipe(v.number(), v.integer()),
  }),
)

export type TeamEloRatingSchema = v.InferOutput<typeof TeamEloRatingSchema>

export const TeamGameSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    teams: v.array(
      v.partial(
        v.object({
          conference: v.string(),
          homeAway: v.string(),
          points: v.pipe(v.number(), v.integer()),
          school: v.string(),
          stats: v.array(v.partial(v.object({ category: v.string(), stat: v.string() }))),
        }),
      ),
    ),
  }),
)

export type TeamGameSchema = v.InferOutput<typeof TeamGameSchema>

export const TeamMatchupSchema = v.partial(
  v.object({
    endYear: v.pipe(v.number(), v.integer()),
    games: v.array(
      v.partial(
        v.object({
          awayScore: v.pipe(v.number(), v.integer()),
          awayTeam: v.string(),
          date: v.string(),
          homeScore: v.pipe(v.number(), v.integer()),
          homeTeam: v.string(),
          neutralSite: v.boolean(),
          season: v.pipe(v.number(), v.integer()),
          season_type: v.string(),
          venue: v.string(),
          week: v.pipe(v.number(), v.integer()),
          winner: v.string(),
        }),
      ),
    ),
    startYear: v.pipe(v.number(), v.integer()),
    team1: v.string(),
    team1Wins: v.pipe(v.number(), v.integer()),
    team2: v.string(),
    team2Wins: v.pipe(v.number(), v.integer()),
    ties: v.pipe(v.number(), v.integer()),
  }),
)

export type TeamMatchupSchema = v.InferOutput<typeof TeamMatchupSchema>

export const TeamPPASchema = v.partial(
  v.object({
    conference: v.string(),
    defense: v.partial(
      v.object({
        cumulative: v.partial(
          v.object({ passing: v.number(), rushing: v.number(), total: v.number() }),
        ),
        firstDown: v.number(),
        overall: v.number(),
        passing: v.number(),
        rushing: v.number(),
        secondDown: v.number(),
        thirdDown: v.number(),
      }),
    ),
    offense: v.partial(
      v.object({
        cumulative: v.partial(
          v.object({ passing: v.number(), rushing: v.number(), total: v.number() }),
        ),
        firstDown: v.number(),
        overall: v.number(),
        passing: v.number(),
        rushing: v.number(),
        secondDown: v.number(),
        thirdDown: v.number(),
      }),
    ),
    season: v.pipe(v.number(), v.integer()),
    team: v.string(),
  }),
)

export type TeamPPASchema = v.InferOutput<typeof TeamPPASchema>

export const TeamRecordSchema = v.partial(
  v.object({
    awayGames: v.partial(
      v.object({
        games: v.pipe(v.number(), v.integer()),
        losses: v.pipe(v.number(), v.integer()),
        ties: v.pipe(v.number(), v.integer()),
        wins: v.pipe(v.number(), v.integer()),
      }),
    ),
    conference: v.string(),
    conferenceGames: v.partial(
      v.object({
        games: v.pipe(v.number(), v.integer()),
        losses: v.pipe(v.number(), v.integer()),
        ties: v.pipe(v.number(), v.integer()),
        wins: v.pipe(v.number(), v.integer()),
      }),
    ),
    division: v.string(),
    expectedWins: v.number(),
    homeGames: v.partial(
      v.object({
        games: v.pipe(v.number(), v.integer()),
        losses: v.pipe(v.number(), v.integer()),
        ties: v.pipe(v.number(), v.integer()),
        wins: v.pipe(v.number(), v.integer()),
      }),
    ),
    team: v.string(),
    total: v.partial(
      v.object({
        games: v.pipe(v.number(), v.integer()),
        losses: v.pipe(v.number(), v.integer()),
        ties: v.pipe(v.number(), v.integer()),
        wins: v.pipe(v.number(), v.integer()),
      }),
    ),
    year: v.pipe(v.number(), v.integer()),
  }),
)

export type TeamRecordSchema = v.InferOutput<typeof TeamRecordSchema>

export const TeamRecruitingRankSchema = v.partial(
  v.object({
    points: v.number(),
    rank: v.pipe(v.number(), v.integer()),
    team: v.string(),
    year: v.pipe(v.number(), v.integer()),
  }),
)

export type TeamRecruitingRankSchema = v.InferOutput<typeof TeamRecruitingRankSchema>

export const TeamSPRatingSchema = v.partial(
  v.object({
    conference: v.string(),
    defense: v.partial(
      v.object({
        explosiveness: v.number(),
        havoc: v.partial(v.object({ db: v.number(), frontSeven: v.number(), total: v.number() })),
        pasing: v.number(),
        passingDowns: v.number(),
        ranking: v.number(),
        rating: v.number(),
        rushing: v.number(),
        standardDowns: v.number(),
        success: v.number(),
      }),
    ),
    offense: v.partial(
      v.object({
        explosiveness: v.number(),
        pace: v.number(),
        passing: v.number(),
        passingDowns: v.number(),
        ranking: v.number(),
        rating: v.number(),
        runRate: v.number(),
        rushing: v.number(),
        standardDowns: v.number(),
        success: v.number(),
      }),
    ),
    ranking: v.number(),
    rating: v.number(),
    secondOrderWins: v.number(),
    sos: v.number(),
    specialTeams: v.partial(v.object({ rating: v.number() })),
    team: v.string(),
    year: v.pipe(v.number(), v.integer()),
  }),
)

export type TeamSPRatingSchema = v.InferOutput<typeof TeamSPRatingSchema>

export const TeamSRSRatingSchema = v.partial(
  v.object({
    conference: v.string(),
    division: v.string(),
    ranking: v.number(),
    rating: v.number(),
    team: v.string(),
    year: v.pipe(v.number(), v.integer()),
  }),
)

export type TeamSRSRatingSchema = v.InferOutput<typeof TeamSRSRatingSchema>

export const TeamSeasonSchema = v.partial(
  v.object({
    games: v.pipe(v.number(), v.integer()),
    losses: v.pipe(v.number(), v.integer()),
    postseason_rank: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Final ranking in the AP poll'),
    ),
    preseason_rank: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Rank in the AP preseason poll'),
    ),
    school: v.string(),
    sp_defense: v.pipe(v.number(), v.description('Final SP+ defensive rating')),
    sp_offense: v.pipe(v.number(), v.description('Final SP+ offensive rating')),
    sp_overall: v.pipe(v.number(), v.description('Final overall SP+ rating')),
    srs: v.pipe(v.number(), v.description('Final SRS rankings')),
    ties: v.pipe(v.number(), v.integer()),
    wins: v.pipe(v.number(), v.integer()),
    year: v.string(),
  }),
)

export type TeamSeasonSchema = v.InferOutput<typeof TeamSeasonSchema>

export const TeamSeasonStatSchema = v.partial(
  v.object({
    conference: v.string(),
    season: v.pipe(v.number(), v.integer()),
    statName: v.string(),
    statValue: v.pipe(v.number(), v.integer()),
    team: v.string(),
  }),
)

export type TeamSeasonStatSchema = v.InferOutput<typeof TeamSeasonStatSchema>

export const TeamTalentSchema = v.partial(
  v.object({ school: v.string(), talent: v.number(), year: v.pipe(v.number(), v.integer()) }),
)

export type TeamTalentSchema = v.InferOutput<typeof TeamTalentSchema>

export const VenueSchema = v.partial(
  v.object({
    capacity: v.pipe(v.number(), v.integer()),
    city: v.string(),
    country_code: v.string(),
    dome: v.boolean(),
    elevation: v.number(),
    grass: v.boolean(),
    id: v.pipe(v.number(), v.integer()),
    location: v.partial(v.object({ x: v.number(), y: v.number() })),
    name: v.string(),
    state: v.string(),
    timezone: v.string(),
    year_constructed: v.pipe(v.number(), v.integer()),
    zip: v.string(),
  }),
)

export type VenueSchema = v.InferOutput<typeof VenueSchema>

export const WeekSchema = v.partial(
  v.object({
    firstGameStart: v.string(),
    lastGameStart: v.string(),
    season: v.pipe(v.number(), v.integer()),
    seasonType: v.string(),
    week: v.pipe(v.number(), v.integer()),
  }),
)

export type WeekSchema = v.InferOutput<typeof WeekSchema>
