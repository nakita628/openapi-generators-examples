import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBalanceOverviewCompaniesCompanyAccountCodeBalances =
  os.getBalanceOverviewCompaniesCompanyAccountCodeBalances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBalanceOverviewMerchantsMerchantAccountCodeBalances =
  os.getBalanceOverviewMerchantsMerchantAccountCodeBalances.handler(async ({ input }) => { throw new Error('Not implemented') })
