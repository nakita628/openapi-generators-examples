import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSAMLProvider = os.getActionGetSAMLProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetSAMLProvider = os.postActionGetSAMLProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
