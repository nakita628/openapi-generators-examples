import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAlerts = os.getAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlertsActive = os.getAlertsActive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlertsActiveCount = os.getAlertsActiveCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlertsActiveZoneZoneId = os.getAlertsActiveZoneZoneId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlertsActiveAreaArea = os.getAlertsActiveAreaArea.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlertsActiveRegionRegion = os.getAlertsActiveRegionRegion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlertsTypes = os.getAlertsTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlertsId = os.getAlertsId.handler(async ({ input }) => { throw new Error('Not implemented') })
