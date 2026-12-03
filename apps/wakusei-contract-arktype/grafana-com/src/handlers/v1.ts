import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Accesspolicies = os.getV1Accesspolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Accesspolicies = os.postV1Accesspolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccesspoliciesConfig = os.getV1AccesspoliciesConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccesspoliciesId = os.getV1AccesspoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccesspoliciesId = os.postV1AccesspoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AccesspoliciesId = os.deleteV1AccesspoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Tokens = os.getV1Tokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Tokens = os.postV1Tokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TokensId = os.getV1TokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TokensId = os.postV1TokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TokensId = os.deleteV1TokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Stacks = os.getV1Stacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Stacks = os.postV1Stacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StacksCheckUrl = os.postV1StacksCheckUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StacksIdOrSlug = os.getV1StacksIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StacksIdOrSlug = os.postV1StacksIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1StacksIdOrSlug = os.deleteV1StacksIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StacksIdOrSlugConnections = os.getV1StacksIdOrSlugConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1StacksIdOrSlugReadiness = os.getV1StacksIdOrSlugReadiness.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
