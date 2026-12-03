import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpcTenancy = os.getActionModifyVpcTenancy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyVpcTenancy = os.postActionModifyVpcTenancy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
