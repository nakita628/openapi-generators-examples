import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1KeyRetrieveLegacySecretKey = os.getV1KeyRetrieveLegacySecretKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAnnotate = os.postV1NameAnnotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameMigrate = os.postV1NameMigrate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentAssessments = os.postV1ParentAssessments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentFirewallpolicies = os.getV1ParentFirewallpolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentFirewallpolicies = os.postV1ParentFirewallpolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentKeys = os.getV1ParentKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentKeys = os.postV1ParentKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentMemberships = os.getV1ParentMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentRelatedaccountgroups = os.getV1ParentRelatedaccountgroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectRelatedaccountgroupmembershipsSearch =
  os.postV1ProjectRelatedaccountgroupmembershipsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
