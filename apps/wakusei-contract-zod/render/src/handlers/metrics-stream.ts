import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetricsStreamOwnerId = os.getMetricsStreamOwnerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMetricsStreamOwnerId = os.putMetricsStreamOwnerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMetricsStreamOwnerId = os.deleteMetricsStreamOwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
