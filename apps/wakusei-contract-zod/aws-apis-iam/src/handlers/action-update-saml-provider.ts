import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateSAMLProvider = os.getActionUpdateSAMLProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateSAMLProvider = os.postActionUpdateSAMLProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
