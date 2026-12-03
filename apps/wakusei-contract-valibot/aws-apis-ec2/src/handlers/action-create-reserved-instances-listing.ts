import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateReservedInstancesListing =
  os.getActionCreateReservedInstancesListing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateReservedInstancesListing =
  os.postActionCreateReservedInstancesListing.handler(async ({ input }) => { throw new Error('Not implemented') })
