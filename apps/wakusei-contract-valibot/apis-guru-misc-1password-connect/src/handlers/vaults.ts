import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVaults = os.getVaults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVaultsVaultUuid = os.getVaultsVaultUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVaultsVaultUuidItems = os.getVaultsVaultUuidItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVaultsVaultUuidItems = os.postVaultsVaultUuidItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVaultsVaultUuidItemsItemUuid = os.getVaultsVaultUuidItemsItemUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putVaultsVaultUuidItemsItemUuid = os.putVaultsVaultUuidItemsItemUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteVaultsVaultUuidItemsItemUuid = os.deleteVaultsVaultUuidItemsItemUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchVaultsVaultUuidItemsItemUuid = os.patchVaultsVaultUuidItemsItemUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVaultsVaultUuidItemsItemUuidFiles = os.getVaultsVaultUuidItemsItemUuidFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVaultsVaultUuidItemsItemUuidFilesFileUuid =
  os.getVaultsVaultUuidItemsItemUuidFilesFileUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVaultsVaultUuidItemsItemUuidFilesFileUuidContent =
  os.getVaultsVaultUuidItemsItemUuidFilesFileUuidContent.handler(async ({ input }) => { throw new Error('Not implemented') })
