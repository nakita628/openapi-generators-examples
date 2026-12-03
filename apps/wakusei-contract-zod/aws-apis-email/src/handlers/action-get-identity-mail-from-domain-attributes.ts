import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetIdentityMailFromDomainAttributes =
  os.getActionGetIdentityMailFromDomainAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetIdentityMailFromDomainAttributes =
  os.postActionGetIdentityMailFromDomainAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
