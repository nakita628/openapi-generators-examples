import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSuggestions = os.getSuggestions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuggestionsConfiguration = os.getSuggestionsConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSuggestionsConfiguration = os.putSuggestionsConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSuggestionsConfigurationAutoapprovalToggle =
  os.getSuggestionsConfigurationAutoapprovalToggle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSuggestionsConfigurationAutoapprovalToggle =
  os.putSuggestionsConfigurationAutoapprovalToggle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSuggestionsConfigurationAutoapprovalToggleSellerSellerId =
  os.putSuggestionsConfigurationAutoapprovalToggleSellerSellerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuggestionsConfigurationSellerSellerId =
  os.getSuggestionsConfigurationSellerSellerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSuggestionsConfigurationSellerSellerId =
  os.putSuggestionsConfigurationSellerSellerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSuggestionsMatchesActionActionName =
  os.putSuggestionsMatchesActionActionName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuggestionsSellerIdSellerSkuId = os.getSuggestionsSellerIdSellerSkuId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSuggestionsSellerIdSellerSkuId = os.putSuggestionsSellerIdSellerSkuId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSuggestionsSellerIdSellerSkuId = os.deleteSuggestionsSellerIdSellerSkuId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSuggestionsSellerIdSellerskuidVersions =
  os.getSuggestionsSellerIdSellerskuidVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuggestionsSellerIdSellerskuidVersionsVersion =
  os.getSuggestionsSellerIdSellerskuidVersionsVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchid =
  os.putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchid.handler(async ({ input }) => { throw new Error('Not implemented') })
