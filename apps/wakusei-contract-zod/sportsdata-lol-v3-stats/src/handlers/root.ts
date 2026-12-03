import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatActiveMemberships = os.getFormatActiveMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatAreas = os.getFormatAreas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatBoxScoreGameid = os.getFormatBoxScoreGameid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatBoxScoresDate = os.getFormatBoxScoresDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatChampions = os.getFormatChampions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatCompetitionDetailsCompetitionid =
  os.getFormatCompetitionDetailsCompetitionid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatCompetitions = os.getFormatCompetitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatGamesByDateDate = os.getFormatGamesByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatHistoricalMemberships = os.getFormatHistoricalMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatHistoricalMembershipsByTeamTeamid =
  os.getFormatHistoricalMembershipsByTeamTeamid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatItems = os.getFormatItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatMembershipsByTeamTeamid = os.getFormatMembershipsByTeamTeamid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatPlayerPlayerid = os.getFormatPlayerPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayers = os.getFormatPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayersByTeamTeamid = os.getFormatPlayersByTeamTeamid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatScheduleRoundid = os.getFormatScheduleRoundid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatSeasonTeamsSeasonid = os.getFormatSeasonTeamsSeasonid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatSpells = os.getFormatSpells.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatStandingsRoundid = os.getFormatStandingsRoundid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatTeams = os.getFormatTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatVenues = os.getFormatVenues.handler(async ({ input }) => { throw new Error('Not implemented') })
