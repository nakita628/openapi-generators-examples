import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountInfo202609ApiUsageDailyPrivateApps =
  os.getAccountInfo202609ApiUsageDailyPrivateApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountInfo202609Details = os.getAccountInfo202609Details.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
