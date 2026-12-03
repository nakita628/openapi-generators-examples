import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEcommerceActivate = os.postEcommerceActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEcommerceAttributionMetrics = os.getEcommerceAttributionMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEcommerceAttributionMetricsConversionSourceConversionSourceId =
  os.getEcommerceAttributionMetricsConversionSourceConversionSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getEcommerceAttributionProductsConversionSourceConversionSourceId =
  os.getEcommerceAttributionProductsConversionSourceConversionSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getEcommerceConfigDisplayCurrency = os.getEcommerceConfigDisplayCurrency.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEcommerceConfigDisplayCurrency = os.postEcommerceConfigDisplayCurrency.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
