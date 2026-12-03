import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestartAppServer = os.getActionRestartAppServer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRestartAppServer = os.postActionRestartAppServer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
