import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1AccountReportsSearch = os.getV1AccountReportsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DetailedLeadReportsSearch = os.getV1DetailedLeadReportsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
