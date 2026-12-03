import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMicroSegRecommendedRules = os.postMicroSegRecommendedRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMicroSegRecommendedRulesNsx = os.postMicroSegRecommendedRulesNsx.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
