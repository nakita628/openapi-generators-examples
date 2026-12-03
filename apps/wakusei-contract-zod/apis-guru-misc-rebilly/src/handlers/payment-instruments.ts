import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentInstruments = os.getPaymentInstruments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentInstruments = os.postPaymentInstruments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentInstrumentsId = os.getPaymentInstrumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPaymentInstrumentsId = os.patchPaymentInstrumentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentInstrumentsIdDeactivation = os.postPaymentInstrumentsIdDeactivation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
