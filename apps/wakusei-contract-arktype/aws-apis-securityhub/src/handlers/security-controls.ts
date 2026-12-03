import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSecurityControlsBatchGet = os.postSecurityControlsBatchGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityControlsDefinitions = os.getSecurityControlsDefinitions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
