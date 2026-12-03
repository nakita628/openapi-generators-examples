import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpots = os.getSpots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpotsId = os.getSpotsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpotsId = os.putSpotsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpotsIdSets = os.getSpotsIdSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpotsIdSets = os.postSpotsIdSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpotsIdSetsSetId = os.getSpotsIdSetsSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpotsIdSetsSetId = os.putSpotsIdSetsSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
