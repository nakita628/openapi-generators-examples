import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateClusterParameterGroup = os.getActionCreateClusterParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateClusterParameterGroup =
  os.postActionCreateClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
