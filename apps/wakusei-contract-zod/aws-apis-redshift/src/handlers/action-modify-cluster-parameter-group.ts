import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyClusterParameterGroup = os.getActionModifyClusterParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyClusterParameterGroup =
  os.postActionModifyClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
