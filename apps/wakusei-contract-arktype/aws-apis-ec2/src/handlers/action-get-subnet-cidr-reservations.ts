import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSubnetCidrReservations = os.getActionGetSubnetCidrReservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetSubnetCidrReservations = os.postActionGetSubnetCidrReservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
