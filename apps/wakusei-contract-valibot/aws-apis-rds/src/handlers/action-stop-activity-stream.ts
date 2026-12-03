import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStopActivityStream = os.getActionStopActivityStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionStopActivityStream = os.postActionStopActivityStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
