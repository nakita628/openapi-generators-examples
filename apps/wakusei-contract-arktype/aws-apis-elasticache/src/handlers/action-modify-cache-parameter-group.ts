import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyCacheParameterGroup = os.getActionModifyCacheParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyCacheParameterGroup = os.postActionModifyCacheParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
