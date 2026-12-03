import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyInstanceAttribute = os.getActionModifyInstanceAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyInstanceAttribute = os.postActionModifyInstanceAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
