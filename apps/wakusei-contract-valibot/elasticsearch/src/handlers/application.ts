import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApplicationSearchApplicationName = os.getApplicationSearchApplicationName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApplicationSearchApplicationName = os.putApplicationSearchApplicationName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApplicationSearchApplicationName =
  os.deleteApplicationSearchApplicationName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApplicationAnalyticsName = os.getApplicationAnalyticsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApplicationAnalyticsName = os.putApplicationAnalyticsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApplicationAnalyticsName = os.deleteApplicationAnalyticsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApplicationAnalytics = os.getApplicationAnalytics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApplicationSearchApplication = os.getApplicationSearchApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApplicationAnalyticsCollectionNameEventEventType =
  os.postApplicationAnalyticsCollectionNameEventEventType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApplicationSearchApplicationNameRenderQuery =
  os.postApplicationSearchApplicationNameRenderQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApplicationSearchApplicationNameSearch =
  os.getApplicationSearchApplicationNameSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApplicationSearchApplicationNameSearch =
  os.postApplicationSearchApplicationNameSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
