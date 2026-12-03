import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOrganizationHealth = os.postOrganizationHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationOverview = os.postOrganizationOverview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationHealthResourceCollection =
  os.postOrganizationHealthResourceCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationInsights = os.postOrganizationInsights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationInsightsSearch = os.postOrganizationInsightsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
