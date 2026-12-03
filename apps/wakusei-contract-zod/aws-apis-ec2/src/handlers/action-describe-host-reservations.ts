import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeHostReservations = os.getActionDescribeHostReservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeHostReservations = os.postActionDescribeHostReservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
