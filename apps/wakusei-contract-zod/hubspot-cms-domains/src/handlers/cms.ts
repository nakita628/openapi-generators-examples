import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCmsDomains202609 = os.getCmsDomains202609.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCmsDomains202609DomainId = os.getCmsDomains202609DomainId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
