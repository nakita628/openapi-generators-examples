import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateClusterSecurityGroup = os.getActionCreateClusterSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateClusterSecurityGroup = os.postActionCreateClusterSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
