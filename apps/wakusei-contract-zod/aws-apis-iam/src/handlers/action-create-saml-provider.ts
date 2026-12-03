import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateSAMLProvider = os.getActionCreateSAMLProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateSAMLProvider = os.postActionCreateSAMLProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
