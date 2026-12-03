import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCounterparties = os.getCounterparties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCounterpartiesCountries = os.getCounterpartiesCountries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCounterpartiesFields = os.getCounterpartiesFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodId =
  os.patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
