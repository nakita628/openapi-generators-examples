import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPurchaseReservedInstancesOffering =
  os.getActionPurchaseReservedInstancesOffering.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPurchaseReservedInstancesOffering =
  os.postActionPurchaseReservedInstancesOffering.handler(async ({ input }) => { throw new Error('Not implemented') })
