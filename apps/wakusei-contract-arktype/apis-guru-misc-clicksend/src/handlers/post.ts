import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPostDirectMailCampaigns = os.getPostDirectMailCampaigns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPostDirectMailCampaignsPrice = os.postPostDirectMailCampaignsPrice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPostDirectMailCampaignsSend = os.postPostDirectMailCampaignsSend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPostDirectMailLocationsSearchCountryQQuery =
  os.getPostDirectMailLocationsSearchCountryQQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostLettersDetectAddress = os.postPostLettersDetectAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPostLettersHistory = os.getPostLettersHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostLettersHistoryExportFilenameFilename =
  os.getPostLettersHistoryExportFilenameFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostLettersPrice = os.postPostLettersPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostLettersSend = os.postPostLettersSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostPostcardsExportFilenameFilename =
  os.getPostPostcardsExportFilenameFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostPostcardsHistory = os.getPostPostcardsHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostPostcardsPrice = os.postPostPostcardsPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostPostcardsSend = os.postPostPostcardsSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostReturnAddresses = os.getPostReturnAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostReturnAddresses = os.postPostReturnAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostReturnAddressesReturnAddressId =
  os.getPostReturnAddressesReturnAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPostReturnAddressesReturnAddressId =
  os.putPostReturnAddressesReturnAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePostReturnAddressesReturnAddressId =
  os.deletePostReturnAddressesReturnAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
