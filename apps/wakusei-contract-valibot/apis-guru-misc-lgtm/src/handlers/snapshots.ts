import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSnapshotsUploadsSessionId = os.postSnapshotsUploadsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSnapshotsUploadsSessionId = os.putSnapshotsUploadsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSnapshotsUploadsSessionId = os.deleteSnapshotsUploadsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSnapshotsProjectIdLanguage = os.getSnapshotsProjectIdLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSnapshotsProjectIdLanguage = os.postSnapshotsProjectIdLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
