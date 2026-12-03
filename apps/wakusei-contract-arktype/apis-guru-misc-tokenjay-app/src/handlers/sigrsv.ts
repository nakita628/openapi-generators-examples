import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSigrsvExchange = os.getSigrsvExchange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSigrsvExchangeAmountInfo = os.getSigrsvExchangeAmountInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSigrsvPrice = os.getSigrsvPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
