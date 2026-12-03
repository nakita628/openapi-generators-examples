import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUtilityV1HealthHeartbeat = os.getUtilityV1HealthHeartbeat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUtilityV1HealthThreadinfo = os.getUtilityV1HealthThreadinfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
