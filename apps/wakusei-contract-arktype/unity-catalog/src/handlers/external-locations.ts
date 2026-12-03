import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExternalLocations = os.getExternalLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExternalLocations = os.postExternalLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalLocationsName = os.getExternalLocationsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExternalLocationsName = os.deleteExternalLocationsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchExternalLocationsName = os.patchExternalLocationsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
