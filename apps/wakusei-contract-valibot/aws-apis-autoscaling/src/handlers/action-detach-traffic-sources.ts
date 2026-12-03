import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachTrafficSources = os.getActionDetachTrafficSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetachTrafficSources = os.postActionDetachTrafficSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
