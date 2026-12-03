import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyFpgaImageAttribute = os.getActionModifyFpgaImageAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyFpgaImageAttribute = os.postActionModifyFpgaImageAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
