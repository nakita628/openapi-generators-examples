import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2Name = os.patchV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameGetEffectivePolicy = os.getV2NameGetEffectivePolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ParentConstraints = os.getV2ParentConstraints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentCustomConstraints = os.getV2ParentCustomConstraints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ParentCustomConstraints = os.postV2ParentCustomConstraints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ParentPolicies = os.getV2ParentPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentPolicies = os.postV2ParentPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
