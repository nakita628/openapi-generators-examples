import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPins = os.getPins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPins = os.postPins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPinsAnalytics = os.getPinsAnalytics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPinsPinId = os.getPinsPinId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePinsPinId = os.deletePinsPinId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPinsPinId = os.patchPinsPinId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPinsPinIdAnalytics = os.getPinsPinIdAnalytics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPinsPinIdProductTags = os.getPinsPinIdProductTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPinsPinIdProductTags = os.postPinsPinIdProductTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPinsPinIdProductTagsBulkDelete = os.postPinsPinIdProductTagsBulkDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPinsPinIdSave = os.postPinsPinIdSave.handler(async ({ input }) => { throw new Error('Not implemented') })
