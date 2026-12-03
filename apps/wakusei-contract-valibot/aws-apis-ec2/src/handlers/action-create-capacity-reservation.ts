import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCapacityReservation = os.getActionCreateCapacityReservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateCapacityReservation = os.postActionCreateCapacityReservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
