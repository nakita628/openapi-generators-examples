import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPageNameMediaTypeExtension = os.getPageNameMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStateNameMediaTypeExtension = os.getStateNameMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
