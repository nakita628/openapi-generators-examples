import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSSHPublicKey = os.getActionGetSSHPublicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetSSHPublicKey = os.postActionGetSSHPublicKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
