import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteClusterSecurityGroup = os.getActionDeleteClusterSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteClusterSecurityGroup = os.postActionDeleteClusterSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
