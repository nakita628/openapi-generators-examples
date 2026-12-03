import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiCard = os.getApiCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCardTypes = os.getApiCardTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFinanceCountries = os.getApiFinanceCountries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFinanceCryptoAddress = os.getApiFinanceCryptoAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFinanceCryptoAddressTypes = os.getApiFinanceCryptoAddressTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFinanceIbanCountryCode = os.getApiFinanceIbanCountryCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFinanceVatValidator = os.postApiFinanceVatValidator.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMiscCultures = os.getApiMiscCultures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMiscRandomAddress = os.getApiMiscRandomAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiName = os.getApiName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiNameBrandName = os.postApiNameBrandName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiNameBusinessName = os.postApiNameBusinessName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNameCultures = os.getApiNameCultures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNameSuggestions = os.getApiNameSuggestions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPhoneCountries = os.getApiPhoneCountries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPhoneGenerate = os.getApiPhoneGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPhoneIMEI = os.getApiPhoneIMEI.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPhoneValidate = os.getApiPhoneValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSocialNumber = os.getApiSocialNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSocialNumber = os.postApiSocialNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiTextHumanize = os.postApiTextHumanize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTextLoremIpsum = os.getApiTextLoremIpsum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTextPassword = os.getApiTextPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiTextReview = os.postApiTextReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiTextTransform = os.postApiTextTransform.handler(async ({ input }) => { throw new Error('Not implemented') })
