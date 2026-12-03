import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCopyDBClusterParameterGroup = os.getActionCopyDBClusterParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCopyDBClusterParameterGroup =
  os.postActionCopyDBClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
