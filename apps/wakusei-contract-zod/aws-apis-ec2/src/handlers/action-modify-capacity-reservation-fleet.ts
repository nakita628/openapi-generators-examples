import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyCapacityReservationFleet =
  os.getActionModifyCapacityReservationFleet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyCapacityReservationFleet =
  os.postActionModifyCapacityReservationFleet.handler(async ({ input }) => { throw new Error('Not implemented') })
