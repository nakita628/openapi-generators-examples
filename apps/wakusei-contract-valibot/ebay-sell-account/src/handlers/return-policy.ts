import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReturnPolicy = os.getReturnPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReturnPolicy = os.postReturnPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReturnPolicyGetByPolicyName = os.getReturnPolicyGetByPolicyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReturnPolicyReturnPolicyId = os.getReturnPolicyReturnPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putReturnPolicyReturnPolicyId = os.putReturnPolicyReturnPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteReturnPolicyReturnPolicyId = os.deleteReturnPolicyReturnPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
