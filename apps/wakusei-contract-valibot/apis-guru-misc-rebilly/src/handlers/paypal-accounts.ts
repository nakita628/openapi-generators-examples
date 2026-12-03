import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaypalAccounts = os.getPaypalAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaypalAccounts = os.postPaypalAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaypalAccountsId = os.getPaypalAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPaypalAccountsId = os.putPaypalAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaypalAccountsIdDeactivation = os.postPaypalAccountsIdDeactivation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
