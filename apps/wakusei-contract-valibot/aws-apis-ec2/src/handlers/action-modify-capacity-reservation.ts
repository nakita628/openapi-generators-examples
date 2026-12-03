import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyCapacityReservation = os.getActionModifyCapacityReservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyCapacityReservation = os.postActionModifyCapacityReservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
