import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1Scans = os.getApiV1Scans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ScansId = os.getApiV1ScansId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ScansIdFilesFileId = os.getApiV1ScansIdFilesFileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
