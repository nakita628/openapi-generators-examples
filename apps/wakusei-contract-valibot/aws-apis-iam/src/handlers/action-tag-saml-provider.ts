import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTagSAMLProvider = os.getActionTagSAMLProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionTagSAMLProvider = os.postActionTagSAMLProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
