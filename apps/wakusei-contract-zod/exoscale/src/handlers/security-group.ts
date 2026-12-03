import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteSecurityGroupIdRulesRuleId = os.deleteSecurityGroupIdRulesRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityGroup = os.getSecurityGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityGroup = os.postSecurityGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityGroupId = os.getSecurityGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityGroupId = os.deleteSecurityGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityGroupIdAttach = os.putSecurityGroupIdAttach.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityGroupIdRules = os.postSecurityGroupIdRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityGroupIdRemoveSource = os.putSecurityGroupIdRemoveSource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSecurityGroupIdDetach = os.putSecurityGroupIdDetach.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityGroupIdAddSource = os.putSecurityGroupIdAddSource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
