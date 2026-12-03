import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelReservedInstancesListing =
  os.getActionCancelReservedInstancesListing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCancelReservedInstancesListing =
  os.postActionCancelReservedInstancesListing.handler(async ({ input }) => { throw new Error('Not implemented') })
