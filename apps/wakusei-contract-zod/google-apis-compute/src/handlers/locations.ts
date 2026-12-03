import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocationsGlobalFirewallPolicies = os.getLocationsGlobalFirewallPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLocationsGlobalFirewallPolicies = os.postLocationsGlobalFirewallPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLocationsGlobalFirewallPoliciesListAssociations =
  os.getLocationsGlobalFirewallPoliciesListAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsGlobalFirewallPoliciesFirewallPolicy =
  os.getLocationsGlobalFirewallPoliciesFirewallPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLocationsGlobalFirewallPoliciesFirewallPolicy =
  os.deleteLocationsGlobalFirewallPoliciesFirewallPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLocationsGlobalFirewallPoliciesFirewallPolicy =
  os.patchLocationsGlobalFirewallPoliciesFirewallPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationsGlobalFirewallPoliciesFirewallPolicyAddAssociation =
  os.postLocationsGlobalFirewallPoliciesFirewallPolicyAddAssociation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postLocationsGlobalFirewallPoliciesFirewallPolicyAddRule =
  os.postLocationsGlobalFirewallPoliciesFirewallPolicyAddRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationsGlobalFirewallPoliciesFirewallPolicyCloneRules =
  os.postLocationsGlobalFirewallPoliciesFirewallPolicyCloneRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsGlobalFirewallPoliciesFirewallPolicyGetAssociation =
  os.getLocationsGlobalFirewallPoliciesFirewallPolicyGetAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsGlobalFirewallPoliciesFirewallPolicyGetRule =
  os.getLocationsGlobalFirewallPoliciesFirewallPolicyGetRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationsGlobalFirewallPoliciesFirewallPolicyMove =
  os.postLocationsGlobalFirewallPoliciesFirewallPolicyMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationsGlobalFirewallPoliciesFirewallPolicyPatchRule =
  os.postLocationsGlobalFirewallPoliciesFirewallPolicyPatchRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationsGlobalFirewallPoliciesFirewallPolicyRemoveAssociation =
  os.postLocationsGlobalFirewallPoliciesFirewallPolicyRemoveAssociation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postLocationsGlobalFirewallPoliciesFirewallPolicyRemoveRule =
  os.postLocationsGlobalFirewallPoliciesFirewallPolicyRemoveRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsGlobalFirewallPoliciesResourceGetIamPolicy =
  os.getLocationsGlobalFirewallPoliciesResourceGetIamPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationsGlobalFirewallPoliciesResourceSetIamPolicy =
  os.postLocationsGlobalFirewallPoliciesResourceSetIamPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLocationsGlobalFirewallPoliciesResourceTestIamPermissions =
  os.postLocationsGlobalFirewallPoliciesResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsGlobalOperations = os.getLocationsGlobalOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLocationsGlobalOperationsOperation =
  os.getLocationsGlobalOperationsOperation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLocationsGlobalOperationsOperation =
  os.deleteLocationsGlobalOperationsOperation.handler(async ({ input }) => { throw new Error('Not implemented') })
