import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateSubnetCidrReservation = os.getActionCreateSubnetCidrReservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateSubnetCidrReservation =
  os.postActionCreateSubnetCidrReservation.handler(async ({ input }) => { throw new Error('Not implemented') })
