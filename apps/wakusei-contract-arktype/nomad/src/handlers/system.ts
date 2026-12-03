import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putSystemGc = os.putSystemGc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSystemReconcileSummaries = os.putSystemReconcileSummaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
