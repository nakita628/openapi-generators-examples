import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppsAppIdKeys = os.getAppsAppIdKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppsAppIdKeys = os.postAppsAppIdKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAppsAppIdKeysKeyId = os.patchAppsAppIdKeysKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppsAppIdKeysKeyIdRevoke = os.postAppsAppIdKeysKeyIdRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppsAppIdNamespaces = os.getAppsAppIdNamespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppsAppIdNamespaces = os.postAppsAppIdNamespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppsAppIdNamespacesNamespaceId = os.deleteAppsAppIdNamespacesNamespaceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAppsAppIdNamespacesNamespaceId = os.patchAppsAppIdNamespacesNamespaceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppsAppIdQueues = os.getAppsAppIdQueues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppsAppIdQueues = os.postAppsAppIdQueues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppsAppIdQueuesQueueId = os.deleteAppsAppIdQueuesQueueId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppsAppIdRules = os.getAppsAppIdRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppsAppIdRules = os.postAppsAppIdRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppsAppIdRulesRuleId = os.getAppsAppIdRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppsAppIdRulesRuleId = os.deleteAppsAppIdRulesRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAppsAppIdRulesRuleId = os.patchAppsAppIdRulesRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAppsId = os.deleteAppsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAppsId = os.patchAppsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppsIdPkcs12 = os.postAppsIdPkcs12.handler(async ({ input }) => { throw new Error('Not implemented') })
