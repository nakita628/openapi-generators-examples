import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSimulatePrincipalPolicy = os.getActionSimulatePrincipalPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSimulatePrincipalPolicy = os.postActionSimulatePrincipalPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
