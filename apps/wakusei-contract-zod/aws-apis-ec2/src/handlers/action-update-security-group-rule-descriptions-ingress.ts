import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateSecurityGroupRuleDescriptionsIngress =
  os.getActionUpdateSecurityGroupRuleDescriptionsIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateSecurityGroupRuleDescriptionsIngress =
  os.postActionUpdateSecurityGroupRuleDescriptionsIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
