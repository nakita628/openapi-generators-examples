import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPurchaseReservedDBInstancesOffering =
  os.getActionPurchaseReservedDBInstancesOffering.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPurchaseReservedDBInstancesOffering =
  os.postActionPurchaseReservedDBInstancesOffering.handler(async ({ input }) => { throw new Error('Not implemented') })
