import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataDivisionsGroupedbyparty = os.getDataDivisionsGroupedbyparty.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataDivisionsMembervoting = os.getDataDivisionsMembervoting.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataDivisionsSearch = os.getDataDivisionsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataDivisionsSearchTotalResults = os.getDataDivisionsSearchTotalResults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataDivisionsDivisionId = os.getDataDivisionsDivisionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
