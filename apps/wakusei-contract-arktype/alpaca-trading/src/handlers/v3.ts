import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3CalendarMarket = os.getV3CalendarMarket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Clock = os.getV3Clock.handler(async ({ input }) => { throw new Error('Not implemented') })
