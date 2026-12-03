import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppApiUsageApplicationId = os.getAppApiUsageApplicationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppFirstParty = os.getAppFirstParty.handler(async ({ input }) => { throw new Error('Not implemented') })
