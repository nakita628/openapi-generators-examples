import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLedgerAccountBalancesUpdateOverdraftLimit =
  os.postLedgerAccountBalancesUpdateOverdraftLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLedgerAccountBalances = os.getLedgerAccountBalances.handler(async ({ input }) => { throw new Error('Not implemented') })
