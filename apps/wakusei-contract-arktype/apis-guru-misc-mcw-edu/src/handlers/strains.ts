import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStrainsAll = os.getStrainsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStrainsChrStartStopMapKey = os.getStrainsChrStartStopMapKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStrainsRgdId = os.getStrainsRgdId.handler(async ({ input }) => { throw new Error('Not implemented') })
