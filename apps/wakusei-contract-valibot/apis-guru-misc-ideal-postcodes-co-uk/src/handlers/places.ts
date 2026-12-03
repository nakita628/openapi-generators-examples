import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlaces = os.getPlaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlacesPlace = os.getPlacesPlace.handler(async ({ input }) => { throw new Error('Not implemented') })
