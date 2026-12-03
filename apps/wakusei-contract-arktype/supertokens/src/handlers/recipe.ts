import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRecipeTotpDeviceImport = os.postRecipeTotpDeviceImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRecipeMultitenancyConnectionuridomain =
  os.putRecipeMultitenancyConnectionuridomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRecipeMultitenancyConnectionuridomainV2 =
  os.putRecipeMultitenancyConnectionuridomainV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecipeMultitenancyConnectionuridomainRemove =
  os.postRecipeMultitenancyConnectionuridomainRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeMultitenancyConnectionuridomainList =
  os.getRecipeMultitenancyConnectionuridomainList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeMultitenancyConnectionuridomainListV2 =
  os.getRecipeMultitenancyConnectionuridomainListV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRecipeMultitenancyApp = os.putRecipeMultitenancyApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRecipeMultitenancyAppV2 = os.putRecipeMultitenancyAppV2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRecipeMultitenancyAppRemove = os.postRecipeMultitenancyAppRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRecipeMultitenancyAppList = os.getRecipeMultitenancyAppList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRecipeMultitenancyAppListV2 = os.getRecipeMultitenancyAppListV2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
