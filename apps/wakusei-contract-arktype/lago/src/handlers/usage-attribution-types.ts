import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsageAttributionTypes = os.getUsageAttributionTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsageAttributionTypes = os.postUsageAttributionTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsageAttributionTypesCode = os.getUsageAttributionTypesCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUsageAttributionTypesCode = os.putUsageAttributionTypesCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsageAttributionTypesCode = os.deleteUsageAttributionTypesCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
