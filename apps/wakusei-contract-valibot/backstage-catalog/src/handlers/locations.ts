import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocations = os.getLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocations = os.postLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationsByQuery = os.postLocationsByQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsId = os.getLocationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLocationsId = os.putLocationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLocationsId = os.deleteLocationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsByEntityKindNamespaceName =
  os.getLocationsByEntityKindNamespaceName.handler(async ({ input }) => { throw new Error('Not implemented') })
