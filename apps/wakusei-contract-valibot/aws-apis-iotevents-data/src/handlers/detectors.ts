import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDetectorsDelete = os.postDetectorsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDetectors = os.postDetectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDetectorsDetectorModelNameKeyValues =
  os.getDetectorsDetectorModelNameKeyValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDetectorsDetectorModelName = os.getDetectorsDetectorModelName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
