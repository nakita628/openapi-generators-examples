import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssumeRoleWithSAML = os.getActionAssumeRoleWithSAML.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAssumeRoleWithSAML = os.postActionAssumeRoleWithSAML.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
