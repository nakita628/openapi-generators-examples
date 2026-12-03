import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentInstrumentGroups = os.postPaymentInstrumentGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentInstrumentGroupsId = os.getPaymentInstrumentGroupsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentInstrumentGroupsIdTransactionRules =
  os.getPaymentInstrumentGroupsIdTransactionRules.handler(async ({ input }) => { throw new Error('Not implemented') })
