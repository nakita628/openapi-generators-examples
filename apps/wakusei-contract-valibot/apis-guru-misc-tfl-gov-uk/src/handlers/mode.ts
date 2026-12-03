import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getModeActiveServiceTypes = os.getModeActiveServiceTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getModeModeArrivals = os.getModeModeArrivals.handler(async ({ input }) => { throw new Error('Not implemented') })
