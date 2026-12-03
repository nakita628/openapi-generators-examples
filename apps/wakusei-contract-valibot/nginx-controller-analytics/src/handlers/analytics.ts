import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnalyticsAlertsRules = os.getAnalyticsAlertsRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsAlertsRules = os.postAnalyticsAlertsRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsAlertsRulesAlertRuleName = os.getAnalyticsAlertsRulesAlertRuleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAnalyticsAlertsRulesAlertRuleName = os.putAnalyticsAlertsRulesAlertRuleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAnalyticsAlertsRulesAlertRuleName =
  os.deleteAnalyticsAlertsRulesAlertRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsAlertsRulesAlertRuleNameAlerts =
  os.getAnalyticsAlertsRulesAlertRuleNameAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsAlertsRulesAlertRuleNameAlertsAlertId =
  os.getAnalyticsAlertsRulesAlertRuleNameAlertsAlertId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsCatalogsMetrics = os.getAnalyticsCatalogsMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalyticsCatalogsMetricsMetricName =
  os.getAnalyticsCatalogsMetricsMetricName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsCatalogsDimensions = os.getAnalyticsCatalogsDimensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalyticsCatalogsDimensionsDimensionName =
  os.getAnalyticsCatalogsDimensionsDimensionName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsEvents = os.getAnalyticsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsEventsId = os.getAnalyticsEventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsForwarders = os.getAnalyticsForwarders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsForwarders = os.postAnalyticsForwarders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsForwardersForwarderName = os.getAnalyticsForwardersForwarderName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAnalyticsForwardersForwarderName = os.putAnalyticsForwardersForwarderName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAnalyticsForwardersForwarderName =
  os.deleteAnalyticsForwardersForwarderName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsMetrics = os.getAnalyticsMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
