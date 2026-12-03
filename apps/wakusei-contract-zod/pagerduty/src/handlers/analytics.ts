import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAnalyticsMetricsIncidentsAll = os.postAnalyticsMetricsIncidentsAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsMetricsIncidentsEscalationPolicies =
  os.postAnalyticsMetricsIncidentsEscalationPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsMetricsIncidentsEscalationPoliciesAll =
  os.postAnalyticsMetricsIncidentsEscalationPoliciesAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsMetricsIncidentsServices =
  os.postAnalyticsMetricsIncidentsServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsMetricsIncidentsServicesAll =
  os.postAnalyticsMetricsIncidentsServicesAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsMetricsIncidentsTeams = os.postAnalyticsMetricsIncidentsTeams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsMetricsIncidentsTeamsAll =
  os.postAnalyticsMetricsIncidentsTeamsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsMetricsPdAdvanceUsageFeatures =
  os.postAnalyticsMetricsPdAdvanceUsageFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsMetricsRespondersAll = os.postAnalyticsMetricsRespondersAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsMetricsRespondersTeams = os.postAnalyticsMetricsRespondersTeams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsMetricsUsersAll = os.postAnalyticsMetricsUsersAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsRawIncidents = os.postAnalyticsRawIncidents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalyticsRawIncidentsId = os.getAnalyticsRawIncidentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalyticsRawIncidentsIdResponses = os.getAnalyticsRawIncidentsIdResponses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsRawRespondersResponderIdIncidents =
  os.postAnalyticsRawRespondersResponderIdIncidents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsRawUsers = os.postAnalyticsRawUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
