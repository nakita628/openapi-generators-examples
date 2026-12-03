import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBanks = os.getBanks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBanksCategories = os.postBanksCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBanksCategoriesIdCategory = os.postBanksCategoriesIdCategory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBanksCategoriesIdCategory = os.deleteBanksCategoriesIdCategory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBanksIdBank = os.getBanksIdBank.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBanksIdConnectorConnections = os.getBanksIdConnectorConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBanksIdConnectorLogos = os.getBanksIdConnectorLogos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBanksIdConnectorLogosMain = os.getBanksIdConnectorLogosMain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBanksIdConnectorLogosThumbnail = os.getBanksIdConnectorLogosThumbnail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBanksIdConnectorSources = os.getBanksIdConnectorSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBanksIdConnectorSourcesIdConnectorSourceFields =
  os.getBanksIdConnectorSourcesIdConnectorSourceFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBanksIdConnectorSourcesIdSource = os.getBanksIdConnectorSourcesIdSource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
