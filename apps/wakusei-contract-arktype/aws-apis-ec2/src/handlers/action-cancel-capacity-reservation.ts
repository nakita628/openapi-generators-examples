import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelCapacityReservation = os.getActionCancelCapacityReservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelCapacityReservation = os.postActionCancelCapacityReservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
