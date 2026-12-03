import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUploadSSHPublicKey = os.getActionUploadSSHPublicKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUploadSSHPublicKey = os.postActionUploadSSHPublicKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
