import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getManagedBlueprints = os.getManagedBlueprints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postManagedBlueprints = os.postManagedBlueprints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getManagedBlueprintsInstanceUuid = os.getManagedBlueprintsInstanceUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putManagedBlueprintsInstanceUuid = os.putManagedBlueprintsInstanceUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteManagedBlueprintsInstanceUuid = os.deleteManagedBlueprintsInstanceUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchManagedBlueprintsInstanceUuid = os.patchManagedBlueprintsInstanceUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postManagedBlueprintsInstanceUuidApply =
  os.postManagedBlueprintsInstanceUuidApply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getManagedBlueprintsInstanceUuidUsedBy =
  os.getManagedBlueprintsInstanceUuidUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getManagedBlueprintsAvailable = os.getManagedBlueprintsAvailable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postManagedBlueprintsImport = os.postManagedBlueprintsImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postManagedBlueprintsValidate = os.postManagedBlueprintsValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
