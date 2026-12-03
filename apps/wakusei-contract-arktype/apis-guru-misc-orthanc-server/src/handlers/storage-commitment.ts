import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStorageCommitmentId = os.getStorageCommitmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStorageCommitmentIdRemove = os.postStorageCommitmentIdRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
