import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatActiveBoxScores = os.getFormatActiveBoxScores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatAllTeams = os.getFormatAllTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatAreAnyGamesInProgress = os.getFormatAreAnyGamesInProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatBoxScoreSeasonWeekHometeam = os.getFormatBoxScoreSeasonWeekHometeam.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatBoxScoreByScoreIDV3Scoreid = os.getFormatBoxScoreByScoreIDV3Scoreid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatBoxScoreV3SeasonWeekHometeam =
  os.getFormatBoxScoreV3SeasonWeekHometeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatBoxScoresSeasonWeek = os.getFormatBoxScoresSeasonWeek.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatBoxScoresDeltaSeasonWeekMinutes =
  os.getFormatBoxScoresDeltaSeasonWeekMinutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutes =
  os.getFormatBoxScoresDeltaV3SeasonWeekPlayerstoincludeMinutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatByesSeason = os.getFormatByesSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatCurrentSeason = os.getFormatCurrentSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatCurrentWeek = os.getFormatCurrentWeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatDailyFantasyPlayersDate = os.getFormatDailyFantasyPlayersDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatDailyFantasyPointsDate = os.getFormatDailyFantasyPointsDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatDfsSlatesByDateDate = os.getFormatDfsSlatesByDateDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatDfsSlatesByWeekSeasonWeek = os.getFormatDfsSlatesByWeekSeasonWeek.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatFantasyDefenseByGameSeasonWeek =
  os.getFormatFantasyDefenseByGameSeasonWeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatFantasyDefenseByGameByTeamSeasonWeekTeam =
  os.getFormatFantasyDefenseByGameByTeamSeasonWeekTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatFantasyDefenseBySeasonSeason =
  os.getFormatFantasyDefenseBySeasonSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatFantasyDefenseBySeasonByTeamSeasonTeam =
  os.getFormatFantasyDefenseBySeasonByTeamSeasonTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatFantasyPlayers = os.getFormatFantasyPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatFantasyPlayersIDP = os.getFormatFantasyPlayersIDP.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatFinalBoxScores = os.getFormatFinalBoxScores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatFreeAgents = os.getFormatFreeAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatGameLeagueLeadersSeasonWeekPositionColumn =
  os.getFormatGameLeagueLeadersSeasonWeekPositionColumn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatGameStatsSeason = os.getFormatGameStatsSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatGameStatsByWeekSeasonWeek = os.getFormatGameStatsByWeekSeasonWeek.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatInjuriesSeasonWeek = os.getFormatInjuriesSeasonWeek.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatInjuriesSeasonWeekTeam = os.getFormatInjuriesSeasonWeekTeam.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatLastCompletedSeason = os.getFormatLastCompletedSeason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatLastCompletedWeek = os.getFormatLastCompletedWeek.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatLiveBoxScores = os.getFormatLiveBoxScores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatNews = os.getFormatNews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatNewsByDateDate = os.getFormatNewsByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatNewsByPlayerIDPlayerid = os.getFormatNewsByPlayerIDPlayerid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatNewsByTeamTeam = os.getFormatNewsByTeamTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerPlayerid = os.getFormatPlayerPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeek =
  os.getFormatPlayerGameRedZoneInsideFiveStatsSeasonWeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameRedZoneInsideTenStatsSeasonWeek =
  os.getFormatPlayerGameRedZoneInsideTenStatsSeasonWeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameRedZoneStatsSeasonWeek =
  os.getFormatPlayerGameRedZoneStatsSeasonWeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayerid =
  os.getFormatPlayerGameStatsByPlayerIDSeasonWeekPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames =
  os.getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameStatsByTeamSeasonWeekTeam =
  os.getFormatPlayerGameStatsByTeamSeasonWeekTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameStatsByWeekSeasonWeek =
  os.getFormatPlayerGameStatsByWeekSeasonWeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutes =
  os.getFormatPlayerGameStatsByWeekDeltaSeasonWeekMinutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameStatsDeltaMinutes = os.getFormatPlayerGameStatsDeltaMinutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatPlayerOwnershipSeasonWeek = os.getFormatPlayerOwnershipSeasonWeek.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatPlayerSeasonRedZoneInsideFiveStatsSeason =
  os.getFormatPlayerSeasonRedZoneInsideFiveStatsSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonRedZoneInsideTenStatsSeason =
  os.getFormatPlayerSeasonRedZoneInsideTenStatsSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonRedZoneStatsSeason =
  os.getFormatPlayerSeasonRedZoneStatsSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonStatsSeason = os.getFormatPlayerSeasonStatsSeason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatPlayerSeasonStatsByPlayerIDSeasonPlayerid =
  os.getFormatPlayerSeasonStatsByPlayerIDSeasonPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonStatsByTeamSeasonTeam =
  os.getFormatPlayerSeasonStatsByTeamSeasonTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonThirdDownStatsSeason =
  os.getFormatPlayerSeasonThirdDownStatsSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayers = os.getFormatPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayersTeam = os.getFormatPlayersTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatProBowlersSeason = os.getFormatProBowlersSeason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatRecentlyUpdatedBoxScoresMinutes =
  os.getFormatRecentlyUpdatedBoxScoresMinutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatRookiesSeason = os.getFormatRookiesSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatSchedulesSeason = os.getFormatSchedulesSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatScoresSeason = os.getFormatScoresSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatScoresByDateDate = os.getFormatScoresByDateDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatScoresByWeekSeasonWeek = os.getFormatScoresByWeekSeasonWeek.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatSeasonLeagueLeadersSeasonPositionColumn =
  os.getFormatSeasonLeagueLeadersSeasonPositionColumn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatSimulatedBoxScoresV3Numberofplays =
  os.getFormatSimulatedBoxScoresV3Numberofplays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatSimulatedScoresNumberofplays =
  os.getFormatSimulatedScoresNumberofplays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatStadiums = os.getFormatStadiums.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatStandingsSeason = os.getFormatStandingsSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTeamGameStatsSeasonWeek = os.getFormatTeamGameStatsSeasonWeek.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames =
  os.getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTeamSeasonStatsSeason = os.getFormatTeamSeasonStatsSeason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatTeams = os.getFormatTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTeamsSeason = os.getFormatTeamsSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTimeframesType = os.getFormatTimeframesType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatUpcomingSeason = os.getFormatUpcomingSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatUpcomingWeek = os.getFormatUpcomingWeek.handler(async ({ input }) => { throw new Error('Not implemented') })
