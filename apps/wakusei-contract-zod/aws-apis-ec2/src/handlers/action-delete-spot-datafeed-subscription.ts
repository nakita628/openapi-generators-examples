import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSpotDatafeedSubscription =
  os.getActionDeleteSpotDatafeedSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteSpotDatafeedSubscription =
  os.postActionDeleteSpotDatafeedSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
