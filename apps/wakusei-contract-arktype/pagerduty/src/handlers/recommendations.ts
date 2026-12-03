import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRecommendationsEventOrchestrationsRules =
  os.getRecommendationsEventOrchestrationsRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdDismiss =
  os.postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdDismiss.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdAccept =
  os.postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteRecommendationsEventOrchestrationsServicesServiceIdAcceptedRulesRuleId =
  os.deleteRecommendationsEventOrchestrationsServicesServiceIdAcceptedRulesRuleId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
