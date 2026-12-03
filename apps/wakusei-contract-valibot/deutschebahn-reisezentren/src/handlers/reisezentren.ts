import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReisezentren = os.getReisezentren.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReisezentrenLocLatLon = os.getReisezentrenLocLatLon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReisezentrenLocLatLonDist = os.getReisezentrenLocLatLonDist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReisezentrenId = os.getReisezentrenId.handler(async ({ input }) => { throw new Error('Not implemented') })
