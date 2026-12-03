import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSummaries = os.getSummaries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSummariesCongress = os.getSummariesCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSummariesCongressBillType = os.getSummariesCongressBillType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
