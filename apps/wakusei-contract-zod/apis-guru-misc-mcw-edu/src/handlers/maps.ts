import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMapsChrChromosomeMapKey = os.getMapsChrChromosomeMapKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMapsChrMapKey = os.getMapsChrMapKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMapsSpeciesTypeKey = os.getMapsSpeciesTypeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
