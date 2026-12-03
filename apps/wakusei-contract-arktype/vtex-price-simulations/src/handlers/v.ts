import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVCustomPricesRules = os.postVCustomPricesRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVCustomPricesRulesPriceAssociationId =
  os.getVCustomPricesRulesPriceAssociationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVCustomPricesRulesPriceAssociationId =
  os.putVCustomPricesRulesPriceAssociationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVCustomPricesRulesPriceAssociationId =
  os.deleteVCustomPricesRulesPriceAssociationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVCustomPricesSessionSchema = os.getVCustomPricesSessionSchema.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVCustomPricesSessionSchema = os.postVCustomPricesSessionSchema.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
