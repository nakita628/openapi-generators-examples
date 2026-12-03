import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSAMLProvider = os.getActionDeleteSAMLProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteSAMLProvider = os.postActionDeleteSAMLProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
