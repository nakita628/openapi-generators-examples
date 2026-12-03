import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOtaUpdatesOtaUpdateId = os.getOtaUpdatesOtaUpdateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOtaUpdatesOtaUpdateId = os.postOtaUpdatesOtaUpdateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOtaUpdatesOtaUpdateId = os.deleteOtaUpdatesOtaUpdateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOtaUpdates = os.getOtaUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
