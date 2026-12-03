import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribePrincipalIdFormat = os.getActionDescribePrincipalIdFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribePrincipalIdFormat = os.postActionDescribePrincipalIdFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
