import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnomaliesId = os.getAnomaliesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnomaliesInsightInsightId = os.postAnomaliesInsightInsightId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
