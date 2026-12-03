import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommercePaymentAccounts202609Status =
  os.getCommercePaymentAccounts202609Status.handler(async ({ input }) => { throw new Error('Not implemented') })
