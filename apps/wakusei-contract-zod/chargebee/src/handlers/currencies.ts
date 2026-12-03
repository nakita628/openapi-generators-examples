import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCurrenciesSiteCurrencyIdAddSchedule =
  os.postCurrenciesSiteCurrencyIdAddSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCurrencies = os.postCurrencies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCurrenciesSiteCurrencyId = os.getCurrenciesSiteCurrencyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCurrenciesSiteCurrencyId = os.postCurrenciesSiteCurrencyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCurrenciesSiteCurrencyIdRemoveSchedule =
  os.postCurrenciesSiteCurrencyIdRemoveSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCurrenciesList = os.getCurrenciesList.handler(async ({ input }) => { throw new Error('Not implemented') })
