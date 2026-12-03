import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetCapacityReservationUsage = os.getActionGetCapacityReservationUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetCapacityReservationUsage =
  os.postActionGetCapacityReservationUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
