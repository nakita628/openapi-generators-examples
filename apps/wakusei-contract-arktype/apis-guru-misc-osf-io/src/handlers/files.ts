import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFilesFileId = os.getFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFilesFileId = os.patchFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdVersions = os.getFilesFileIdVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdVersionsVersionId = os.getFilesFileIdVersionsVersionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
