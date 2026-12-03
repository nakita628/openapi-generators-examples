import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeauthorizeDataShare = os.getActionDeauthorizeDataShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeauthorizeDataShare = os.postActionDeauthorizeDataShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
