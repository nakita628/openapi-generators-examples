import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getManagedAccounts = os.getManagedAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postManagedAccounts = os.postManagedAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getManagedAccountsId = os.getManagedAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postManagedAccountsIdActionsDisable = os.postManagedAccountsIdActionsDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postManagedAccountsIdActionsEnable = os.postManagedAccountsIdActionsEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
