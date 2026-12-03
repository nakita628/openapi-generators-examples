import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyImageAttribute = os.getActionModifyImageAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyImageAttribute = os.postActionModifyImageAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
