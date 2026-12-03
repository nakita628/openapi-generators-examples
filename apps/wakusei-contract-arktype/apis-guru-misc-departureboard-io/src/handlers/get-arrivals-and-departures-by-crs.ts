import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetArrivalsAndDeparturesByCRSCRS = os.getGetArrivalsAndDeparturesByCRSCRS.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
