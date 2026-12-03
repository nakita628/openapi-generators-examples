import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatPlayByPlaySeasonWeekHometeam =
  os.getFormatPlayByPlaySeasonWeekHometeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayByPlayDeltaSeasonWeekMinutes =
  os.getFormatPlayByPlayDeltaSeasonWeekMinutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatSimulatedPlayByPlayNumberofplays =
  os.getFormatSimulatedPlayByPlayNumberofplays.handler(async ({ input }) => { throw new Error('Not implemented') })
