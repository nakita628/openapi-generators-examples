import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSubnetCidrReservation = os.getActionDeleteSubnetCidrReservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteSubnetCidrReservation =
  os.postActionDeleteSubnetCidrReservation.handler(async ({ input }) => { throw new Error('Not implemented') })
