import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelCapacityReservationFleets =
  os.getActionCancelCapacityReservationFleets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCancelCapacityReservationFleets =
  os.postActionCancelCapacityReservationFleets.handler(async ({ input }) => { throw new Error('Not implemented') })
