import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpcAttribute = os.getActionModifyVpcAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyVpcAttribute = os.postActionModifyVpcAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
