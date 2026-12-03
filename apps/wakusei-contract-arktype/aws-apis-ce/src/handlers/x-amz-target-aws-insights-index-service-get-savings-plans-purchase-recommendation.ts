import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendation =
  os.postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
