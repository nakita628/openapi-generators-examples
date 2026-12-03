import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionVerifyDomainIdentity = os.getActionVerifyDomainIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionVerifyDomainIdentity = os.postActionVerifyDomainIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
