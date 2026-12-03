import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListSSHPublicKeys = os.getActionListSSHPublicKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListSSHPublicKeys = os.postActionListSSHPublicKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
