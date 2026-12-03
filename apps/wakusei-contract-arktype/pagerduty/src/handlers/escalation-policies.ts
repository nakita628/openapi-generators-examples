import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEscalationPolicies = os.getEscalationPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEscalationPolicies = os.postEscalationPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEscalationPoliciesId = os.getEscalationPoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEscalationPoliciesId = os.putEscalationPoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEscalationPoliciesId = os.deleteEscalationPoliciesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEscalationPoliciesIdAuditRecords = os.getEscalationPoliciesIdAuditRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
