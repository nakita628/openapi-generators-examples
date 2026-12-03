import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMoneyMarketFundsList = os.getMoneyMarketFundsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoneyMarketFundsWorld = os.getMoneyMarketFundsWorld.handler(async ({ input }) => { throw new Error('Not implemented') })
