import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateSecurityGroupRuleDescriptionsEgress =
  os.getActionUpdateSecurityGroupRuleDescriptionsEgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateSecurityGroupRuleDescriptionsEgress =
  os.postActionUpdateSecurityGroupRuleDescriptionsEgress.handler(async ({ input }) => { throw new Error('Not implemented') })
