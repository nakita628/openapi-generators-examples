import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocationsV4 = os.getLocationsV4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationsV4 = os.postLocationsV4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLocationsV4 = os.deleteLocationsV4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsV4Health = os.getLocationsV4Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsV4Version = os.getLocationsV4Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsV4LocationId = os.getLocationsV4LocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLocationsV4LocationId = os.putLocationsV4LocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLocationsV4LocationId = os.deleteLocationsV4LocationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
