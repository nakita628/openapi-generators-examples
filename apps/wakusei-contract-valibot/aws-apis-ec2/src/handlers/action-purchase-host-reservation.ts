import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPurchaseHostReservation = os.getActionPurchaseHostReservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPurchaseHostReservation = os.postActionPurchaseHostReservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
