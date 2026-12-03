import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResourcePolicyResourceArn = os.getResourcePolicyResourceArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postResourcePolicyResourceArn = os.postResourcePolicyResourceArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteResourcePolicyResourceArn = os.deleteResourcePolicyResourceArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
