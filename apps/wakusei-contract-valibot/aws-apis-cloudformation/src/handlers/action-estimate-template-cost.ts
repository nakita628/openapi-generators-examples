import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEstimateTemplateCost = os.getActionEstimateTemplateCost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionEstimateTemplateCost = os.postActionEstimateTemplateCost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
