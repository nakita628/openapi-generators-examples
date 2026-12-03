import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Enterprises = os.getV1Enterprises.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Enterprises = os.postV1Enterprises.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SignupUrls = os.postV1SignupUrls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameIssueCommand = os.postV1NameIssueCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDevices = os.getV1ParentDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentEnrollmentTokens = os.getV1ParentEnrollmentTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentEnrollmentTokens = os.postV1ParentEnrollmentTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentPolicies = os.getV1ParentPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentWebApps = os.getV1ParentWebApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentWebApps = os.postV1ParentWebApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentWebTokens = os.postV1ParentWebTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
