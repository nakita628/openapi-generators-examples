import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPriceVariantsPriceVariantIdDelete =
  os.postPriceVariantsPriceVariantIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPriceVariants = os.getPriceVariants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPriceVariants = os.postPriceVariants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPriceVariantsPriceVariantId = os.getPriceVariantsPriceVariantId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPriceVariantsPriceVariantId = os.postPriceVariantsPriceVariantId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
