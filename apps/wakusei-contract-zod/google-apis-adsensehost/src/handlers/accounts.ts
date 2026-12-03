import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountId = os.getAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdAdclients = os.getAccountsAccountIdAdclients.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdAdclientsAdClientId =
  os.getAccountsAccountIdAdclientsAdClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdAdclientsAdClientIdAdunits =
  os.getAccountsAccountIdAdclientsAdClientIdAdunits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountIdAdclientsAdClientIdAdunits =
  os.postAccountsAccountIdAdclientsAdClientIdAdunits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsAccountIdAdclientsAdClientIdAdunits =
  os.putAccountsAccountIdAdclientsAdClientIdAdunits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountsAccountIdAdclientsAdClientIdAdunits =
  os.patchAccountsAccountIdAdclientsAdClientIdAdunits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId =
  os.getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId =
  os.deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode =
  os.getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdReports = os.getAccountsAccountIdReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
