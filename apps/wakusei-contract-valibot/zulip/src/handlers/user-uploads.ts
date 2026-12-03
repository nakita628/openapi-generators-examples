import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUserUploads = os.postUserUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUploadsRealmIdStrFilename = os.getUserUploadsRealmIdStrFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
