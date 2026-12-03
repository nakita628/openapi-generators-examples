import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteClusterParameterGroup = os.getActionDeleteClusterParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteClusterParameterGroup =
  os.postActionDeleteClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
