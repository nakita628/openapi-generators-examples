import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetadataCascadePolicies = os.getMetadataCascadePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMetadataCascadePolicies = os.postMetadataCascadePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetadataCascadePoliciesMetadataCascadePolicyId =
  os.getMetadataCascadePoliciesMetadataCascadePolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMetadataCascadePoliciesMetadataCascadePolicyId =
  os.deleteMetadataCascadePoliciesMetadataCascadePolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetadataCascadePoliciesMetadataCascadePolicyIdApply =
  os.postMetadataCascadePoliciesMetadataCascadePolicyIdApply.handler(async ({ input }) => { throw new Error('Not implemented') })
