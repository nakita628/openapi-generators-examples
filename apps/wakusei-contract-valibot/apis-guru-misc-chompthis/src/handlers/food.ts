import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFoodBrandedBarcodePhp = os.getFoodBrandedBarcodePhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFoodBrandedNamePhp = os.getFoodBrandedNamePhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFoodBrandedSearchPhp = os.getFoodBrandedSearchPhp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFoodIngredientSearchPhp = os.getFoodIngredientSearchPhp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
