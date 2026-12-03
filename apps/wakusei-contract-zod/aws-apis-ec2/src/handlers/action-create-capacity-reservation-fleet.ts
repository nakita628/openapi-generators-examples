import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCapacityReservationFleet =
  os.getActionCreateCapacityReservationFleet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateCapacityReservationFleet =
  os.postActionCreateCapacityReservationFleet.handler(async ({ input }) => { throw new Error('Not implemented') })
