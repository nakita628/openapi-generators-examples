import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccount = os.getAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccount = os.postAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccount = os.putAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountUsageYearMonthType = os.getAccountUsageYearMonthType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
