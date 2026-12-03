import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentInitiationRecipientCreate = os.postPaymentInitiationRecipientCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentInitiationPaymentReverse = os.postPaymentInitiationPaymentReverse.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentInitiationRecipientGet = os.postPaymentInitiationRecipientGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentInitiationRecipientList = os.postPaymentInitiationRecipientList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentInitiationPaymentCreate = os.postPaymentInitiationPaymentCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentInitiationPaymentTokenCreate =
  os.postPaymentInitiationPaymentTokenCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentInitiationConsentCreate = os.postPaymentInitiationConsentCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentInitiationConsentGet = os.postPaymentInitiationConsentGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentInitiationConsentRevoke = os.postPaymentInitiationConsentRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentInitiationConsentPaymentExecute =
  os.postPaymentInitiationConsentPaymentExecute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentInitiationPaymentGet = os.postPaymentInitiationPaymentGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentInitiationPaymentList = os.postPaymentInitiationPaymentList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
