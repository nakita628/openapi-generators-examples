import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentInstruments = os.postPaymentInstruments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentInstrumentsReveal = os.postPaymentInstrumentsReveal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentInstrumentsId = os.getPaymentInstrumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPaymentInstrumentsId = os.patchPaymentInstrumentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentInstrumentsIdNetworkTokenActivationData =
  os.getPaymentInstrumentsIdNetworkTokenActivationData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentInstrumentsIdNetworkTokenActivationData =
  os.postPaymentInstrumentsIdNetworkTokenActivationData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentInstrumentsIdNetworkTokens = os.getPaymentInstrumentsIdNetworkTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentInstrumentsIdReveal = os.getPaymentInstrumentsIdReveal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPaymentInstrumentsIdTransactionRules =
  os.getPaymentInstrumentsIdTransactionRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers =
  os.getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers =
  os.postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers =
  os.deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers =
  os.patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
