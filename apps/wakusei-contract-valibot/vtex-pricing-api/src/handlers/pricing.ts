import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPricingConfig = os.getPricingConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPricingMigration = os.getPricingMigration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPricingPipelineCatalog = os.getPricingPipelineCatalog.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPricingPipelineCatalogPriceTableId =
  os.getPricingPipelineCatalogPriceTableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPricingPipelineCatalogPriceTableId =
  os.putPricingPipelineCatalogPriceTableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPricingPricesItemId = os.getPricingPricesItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPricingPricesItemId = os.putPricingPricesItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePricingPricesItemId = os.deletePricingPricesItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPricingPricesItemIdComputedPriceTableId =
  os.getPricingPricesItemIdComputedPriceTableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPricingPricesItemIdFixed = os.getPricingPricesItemIdFixed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPricingPricesItemIdFixedPriceTableId =
  os.getPricingPricesItemIdFixedPriceTableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPricingPricesItemIdFixedPriceTableId =
  os.postPricingPricesItemIdFixedPriceTableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePricingPricesItemIdFixedPriceTableId =
  os.deletePricingPricesItemIdFixedPriceTableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPricingTables = os.getPricingTables.handler(async ({ input }) => { throw new Error('Not implemented') })
