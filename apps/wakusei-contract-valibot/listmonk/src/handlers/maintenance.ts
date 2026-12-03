import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteMaintenanceSubscribersType = os.deleteMaintenanceSubscribersType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMaintenanceAnalyticsType = os.deleteMaintenanceAnalyticsType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMaintenanceSubscriptionsUnconfirmed =
  os.deleteMaintenanceSubscriptionsUnconfirmed.handler(async ({ input }) => { throw new Error('Not implemented') })
