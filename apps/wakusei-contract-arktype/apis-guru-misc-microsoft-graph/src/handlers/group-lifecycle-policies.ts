import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupLifecyclePolicies = os.getGroupLifecyclePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGroupLifecyclePolicies = os.postGroupLifecyclePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupLifecyclePoliciesCount = os.getGroupLifecyclePoliciesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupLifecyclePoliciesGroupLifecyclePolicyId =
  os.getGroupLifecyclePoliciesGroupLifecyclePolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupLifecyclePoliciesGroupLifecyclePolicyId =
  os.deleteGroupLifecyclePoliciesGroupLifecyclePolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGroupLifecyclePoliciesGroupLifecyclePolicyId =
  os.patchGroupLifecyclePoliciesGroupLifecyclePolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphAddGroup =
  os.postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphAddGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphRemoveGroup =
  os.postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphRemoveGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
