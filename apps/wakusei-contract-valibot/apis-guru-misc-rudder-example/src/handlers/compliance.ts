import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCompliance = os.getCompliance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getComplianceNodes = os.getComplianceNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getComplianceNodesNodeId = os.getComplianceNodesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getComplianceRules = os.getComplianceRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getComplianceRulesRuleId = os.getComplianceRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
