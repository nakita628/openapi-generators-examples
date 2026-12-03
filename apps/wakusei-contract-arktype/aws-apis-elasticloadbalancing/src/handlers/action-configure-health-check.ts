import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionConfigureHealthCheck = os.getActionConfigureHealthCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionConfigureHealthCheck = os.postActionConfigureHealthCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
