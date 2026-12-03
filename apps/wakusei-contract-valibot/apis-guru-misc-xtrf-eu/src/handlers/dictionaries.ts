import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDictionariesActive = os.getDictionariesActive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDictionariesAll = os.getDictionariesAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDictionariesCurrencyIsoCodeExchangeRate =
  os.getDictionariesCurrencyIsoCodeExchangeRate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDictionariesCurrencyIsoCodeExchangeRate =
  os.postDictionariesCurrencyIsoCodeExchangeRate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDictionariesTypeActive = os.getDictionariesTypeActive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDictionariesTypeAll = os.getDictionariesTypeAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDictionariesTypeId = os.getDictionariesTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
