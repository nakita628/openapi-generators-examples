import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2CalendarMarket = os.getV2CalendarMarket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Clock = os.getV2Clock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EventsAdminActions = os.getV2EventsAdminActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EventsFundingStatus = os.getV2EventsFundingStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EventsIpos = os.getV2EventsIpos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EventsJournalsStatus = os.getV2EventsJournalsStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2EventsRebalancer = os.getV2EventsRebalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EventsSystem = os.getV2EventsSystem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EventsTrades = os.getV2EventsTrades.handler(async ({ input }) => { throw new Error('Not implemented') })
