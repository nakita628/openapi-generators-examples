import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountsAuthinfo = os.getAccountsAuthinfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsBatch = os.postAccountsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountIdCredentials = os.postAccountsAccountIdCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdLabels = os.getAccountsAccountIdLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsAccountIdLabels = os.postAccountsAccountIdLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountsAccountIdLabelsLabelId = os.deleteAccountsAccountIdLabelsLabelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountsAccountIdLabelsLabelId = os.patchAccountsAccountIdLabelsLabelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdReturncarrier = os.getAccountsAccountIdReturncarrier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsAccountIdReturncarrier = os.postAccountsAccountIdReturncarrier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountsAccountIdReturncarrierCarrierAccountId =
  os.deleteAccountsAccountIdReturncarrierCarrierAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountsAccountIdReturncarrierCarrierAccountId =
  os.patchAccountsAccountIdReturncarrierCarrierAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
