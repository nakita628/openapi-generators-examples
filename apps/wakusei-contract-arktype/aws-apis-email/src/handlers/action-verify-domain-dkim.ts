import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionVerifyDomainDkim = os.getActionVerifyDomainDkim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionVerifyDomainDkim = os.postActionVerifyDomainDkim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
