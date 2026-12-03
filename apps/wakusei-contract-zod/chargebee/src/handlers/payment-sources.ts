import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentSourcesCreateUsingPermanentToken =
  os.postPaymentSourcesCreateUsingPermanentToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentSourcesCustPaymentSourceIdDelete =
  os.postPaymentSourcesCustPaymentSourceIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentSourcesCreateCard = os.postPaymentSourcesCreateCard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentSourcesCustPaymentSourceIdGatewayPaymentMethodTokens =
  os.getPaymentSourcesCustPaymentSourceIdGatewayPaymentMethodTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentSourcesCustPaymentSourceIdVerifyBankAccount =
  os.postPaymentSourcesCustPaymentSourceIdVerifyBankAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentSources = os.getPaymentSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentSourcesCustPaymentSourceIdExportPaymentSource =
  os.postPaymentSourcesCustPaymentSourceIdExportPaymentSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentSourcesCreateUsingPaymentIntent =
  os.postPaymentSourcesCreateUsingPaymentIntent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentSourcesCustPaymentSourceId = os.getPaymentSourcesCustPaymentSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentSourcesCreateVoucherPaymentSource =
  os.postPaymentSourcesCreateVoucherPaymentSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentSourcesCreateUsingTempToken =
  os.postPaymentSourcesCreateUsingTempToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentSourcesCustPaymentSourceIdUpdateCard =
  os.postPaymentSourcesCustPaymentSourceIdUpdateCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentSourcesCustPaymentSourceIdSwitchGatewayAccount =
  os.postPaymentSourcesCustPaymentSourceIdSwitchGatewayAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentSourcesCreateUsingToken = os.postPaymentSourcesCreateUsingToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentSourcesCustPaymentSourceIdDeleteLocal =
  os.postPaymentSourcesCustPaymentSourceIdDeleteLocal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentSourcesCreateBankAccount = os.postPaymentSourcesCreateBankAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentSourcesCustPaymentSourceIdUpdateBankAccount =
  os.postPaymentSourcesCustPaymentSourceIdUpdateBankAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
