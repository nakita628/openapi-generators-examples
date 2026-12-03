import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKpiDauDataSeries = os.getKpiDauDataSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKpiMauDataSeries = os.getKpiMauDataSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKpiNewUsersDataSeries = os.getKpiNewUsersDataSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKpiUninstallsDataSeries = os.getKpiUninstallsDataSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
