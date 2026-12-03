import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListSnapshotsInRecycleBin = os.getActionListSnapshotsInRecycleBin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListSnapshotsInRecycleBin = os.postActionListSnapshotsInRecycleBin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
