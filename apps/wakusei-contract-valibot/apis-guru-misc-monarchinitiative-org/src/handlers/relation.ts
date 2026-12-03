import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRelationUsage = os.getRelationUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRelationUsageBetweenSubjectCategoryObjectCategory =
  os.getRelationUsageBetweenSubjectCategoryObjectCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRelationUsagePivot = os.getRelationUsagePivot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRelationUsagePivotLabel = os.getRelationUsagePivotLabel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
