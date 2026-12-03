import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpotsets = os.getSpotsets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpotsets = os.postSpotsets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpotsetsId = os.getSpotsetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpotsetsId = os.putSpotsetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
