import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDomainsSearch = os.getDomainsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsTldZoneId = os.getDomainsTldZoneId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsTldZoneIdDownload = os.getDomainsTldZoneIdDownload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomainsTldZoneIdSearch = os.getDomainsTldZoneIdSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomainsUpdatesAdded = os.getDomainsUpdatesAdded.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsUpdatesAddedDownload = os.getDomainsUpdatesAddedDownload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomainsUpdatesDeleted = os.getDomainsUpdatesDeleted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsUpdatesDeletedDownload = os.getDomainsUpdatesDeletedDownload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomainsUpdatesList = os.getDomainsUpdatesList.handler(async ({ input }) => { throw new Error('Not implemented') })
