import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPurchaseReservedNodeOffering =
  os.getActionPurchaseReservedNodeOffering.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPurchaseReservedNodeOffering =
  os.postActionPurchaseReservedNodeOffering.handler(async ({ input }) => { throw new Error('Not implemented') })
