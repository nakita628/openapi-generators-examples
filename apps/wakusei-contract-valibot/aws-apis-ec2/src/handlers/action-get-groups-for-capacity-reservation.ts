import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetGroupsForCapacityReservation =
  os.getActionGetGroupsForCapacityReservation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetGroupsForCapacityReservation =
  os.postActionGetGroupsForCapacityReservation.handler(async ({ input }) => { throw new Error('Not implemented') })
