import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinition =
  os.postXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinition.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
