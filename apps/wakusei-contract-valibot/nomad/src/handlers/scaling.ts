import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScalingPolicies = os.getScalingPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScalingPolicyPolicyID = os.getScalingPolicyPolicyID.handler(async ({ input }) => { throw new Error('Not implemented') })
