import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBlueprints = os.getBlueprints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBlueprintsValidate = os.postBlueprintsValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlueprintsBlueprintId = os.getBlueprintsBlueprintId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBlueprintsBlueprintId = os.deleteBlueprintsBlueprintId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBlueprintsBlueprintId = os.patchBlueprintsBlueprintId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBlueprintsBlueprintIdSyncs = os.getBlueprintsBlueprintIdSyncs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
