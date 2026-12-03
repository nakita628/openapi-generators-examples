import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPausedIncidentReportsAlerts = os.getPausedIncidentReportsAlerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPausedIncidentReportsCounts = os.getPausedIncidentReportsCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
