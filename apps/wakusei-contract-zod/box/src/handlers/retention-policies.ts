import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRetentionPolicies = os.getRetentionPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRetentionPolicies = os.postRetentionPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRetentionPoliciesRetentionPolicyId =
  os.getRetentionPoliciesRetentionPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRetentionPoliciesRetentionPolicyId =
  os.putRetentionPoliciesRetentionPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRetentionPoliciesRetentionPolicyId =
  os.deleteRetentionPoliciesRetentionPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRetentionPoliciesRetentionPolicyIdAssignments =
  os.getRetentionPoliciesRetentionPolicyIdAssignments.handler(async ({ input }) => { throw new Error('Not implemented') })
