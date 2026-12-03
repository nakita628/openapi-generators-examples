import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSSHPublicKey = os.getActionDeleteSSHPublicKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteSSHPublicKey = os.postActionDeleteSSHPublicKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
