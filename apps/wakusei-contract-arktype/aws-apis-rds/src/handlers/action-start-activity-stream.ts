import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStartActivityStream = os.getActionStartActivityStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionStartActivityStream = os.postActionStartActivityStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
