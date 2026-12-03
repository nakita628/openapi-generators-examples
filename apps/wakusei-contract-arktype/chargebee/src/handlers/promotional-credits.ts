import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPromotionalCreditsAccountCreditId = os.getPromotionalCreditsAccountCreditId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPromotionalCredits = os.getPromotionalCredits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPromotionalCreditsDeduct = os.postPromotionalCreditsDeduct.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPromotionalCreditsSet = os.postPromotionalCreditsSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPromotionalCreditsAdd = os.postPromotionalCreditsAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
