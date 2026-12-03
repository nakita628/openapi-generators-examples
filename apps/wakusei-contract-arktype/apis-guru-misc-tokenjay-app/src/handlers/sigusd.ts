import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSigusdExchange = os.getSigusdExchange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSigusdExchangeAmountInfo = os.getSigusdExchangeAmountInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSigusdPrice = os.getSigusdPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
